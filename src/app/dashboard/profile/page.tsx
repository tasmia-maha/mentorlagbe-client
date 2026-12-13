
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, UserRound, Upload } from "lucide-react";
import { authClient } from "@/lib/auth";

interface UserProfile {
  name: string;
  email: string;
  image?: string;
  role: string;
  plan: string;
  phone?: string;
  bio?: string;
  createdAt?: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    phone: "",
    bio: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.push("/sign-in");
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/users/me`,
          { credentials: "include" }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load profile.");
        }

        setProfile(data.user);
        setFormData({
          name: data.user.name || "",
          image: data.user.image || "",
          phone: data.user.phone || "",
          bio: data.user.bio || "",
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [session, isPending, router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


const handleImageUpload = async (
  e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const uploadData = new FormData();
      uploadData.append("image", file);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/uploads/image`,
        {
          method: "POST",
          credentials: "include",
          body: uploadData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Image upload failed.");
      }

      setFormData((prev) => ({
        ...prev,
        image: data.imageUrl,
      }));
      console.log("Uploaded Image URL:", data.imageUrl);
      setMessage("Image uploaded! Click Save Changes to update your profile.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Image upload failed."
      );
    } finally {
      setSaving(false);
      e.target.value = "";
    }
  };


  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/users/me`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update profile.");
      }

      setProfile(data.user);
      setFormData({
        name: data.user.name || "",
        image: data.user.image || "",
        phone: data.user.phone || "",
        bio: data.user.bio || "",
      });

      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  if (isPending || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!session) return null;

  if (!profile) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6">
        <p className="text-red-500">
          {error || "Unable to load profile."}
        </p>
        <button
          onClick={() => router.back()}
          className="btn btn-primary"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">

        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            My Profile
          </h1>
          <p className="mt-2 text-slate-500">
            Manage your personal information and account details.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="bg-linear-to-r from-blue-700 to-indigo-600 px-6 py-8 text-white">
            <div className="flex flex-col items-center gap-4 sm:flex-row">

              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-white text-blue-700">
                {formData.image ? (
                  <img
                    src={formData.image}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound size={48} />
                )}
              </div>

              <div className="text-center sm:text-left">
                <h2 className="text-2xl font-bold">
                  {profile.name}
                </h2>
                <p className="text-blue-100">{profile.email}</p>

                <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                  <span className="badge badge-outline border-white text-white">
                    {profile.role}
                  </span>
                  <span className="badge badge-outline border-white text-white">
                    {profile.plan} plan
                  </span>
                </div>
              </div>

            </div>
          </div>

          <form onSubmit={handleUpdate} className="space-y-6 p-6 sm:p-8">

            {message && (
              <div className="alert alert-success">
                {message}
              </div>
            )}

            {error && (
              <div className="alert alert-error">
                {error}
              </div>
            )}

            <div>
              <h3 className="text-xl font-semibold text-slate-900">
                Personal Information
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Update your profile information below.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input input-bordered w-full"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profile.email}
                  readOnly
                  className="input input-bordered w-full bg-slate-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input input-bordered w-full"
                  placeholder="Your phone number"
                />
              </div>

              
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Profile Picture
                </label>

                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-blue-400 bg-blue-50 px-4 py-4 text-sm font-medium text-blue-700 transition hover:bg-blue-100">
                  <Upload size={18} />
                    Choose Image

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={saving}
                      className="hidden"
                    />
                </label>

                <p className="mt-2 text-xs text-slate-500">
                  JPG, PNG or other image formats. Maximum size 5 MB.
                </p>
              </div>


            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                About Me / Bio
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows={4}
                maxLength={500}
                className="textarea textarea-bordered w-full"
                placeholder="Write something about yourself..."
              />
              <p className="mt-1 text-right text-xs text-slate-400">
                {formData.bio.length}/500
              </p>
            </div>

            <div className="grid gap-5 rounded-xl bg-slate-50 p-5 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500">Account Role</p>
                <p className="mt-1 font-semibold capitalize text-slate-900">
                  {profile.role}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Subscription Plan</p>
                <p className="mt-1 font-semibold capitalize text-slate-900">
                  {profile.plan}
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-100 pt-5">
              <button
                type="submit"
                disabled={saving}
                className="btn btn-primary gap-2 px-8"
              >
                {saving ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <Save size={18} />
                )}
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </main>
  );
}
