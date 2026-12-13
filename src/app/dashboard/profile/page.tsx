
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

      setMessage(
        "Image uploaded! Click Save Changes to update your profile."
      );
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
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
        <p className="text-center text-red-500">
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
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-4xl">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-5 flex min-h-10 items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-700 sm:mb-6"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Page Heading */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
            Manage your personal information and account details.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Profile Header */}
          <div className="bg-linear-to-r from-blue-600 to-indigo-500 px-4 py-7 text-white sm:px-6 sm:py-8">
            <div className="flex min-w-0 flex-col items-center gap-4 sm:flex-row">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-white text-blue-700 sm:h-24 sm:w-24">
                {formData.image ? (
                  <img
                    src={formData.image}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound size={44} />
                )}
              </div>

              <div className="min-w-0 text-center sm:text-left">
                <h2 className="wrap-break-word text-xl font-bold sm:text-2xl">
                  {profile.name}
                </h2>

                <p className="mt-1 wrap-break-word text-sm text-blue-100">
                  {profile.email}
                </p>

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

          {/* Profile Form */}
          <form
            onSubmit={handleUpdate}
            className="space-y-5 p-4 sm:space-y-6 sm:p-8"
          >
            {/* Messages */}
            {message && (
              <div className="alert alert-success min-w-0 text-sm">
                <span className="wrap-break-word">{message}</span>
              </div>
            )}

            {error && (
              <div className="alert alert-error min-w-0 text-sm">
                <span className="wrap-break-word  ">{error}</span>
              </div>
            )}

            {/* Personal Information */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 sm:text-xl">
                Personal Information
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Update your profile information below.
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
              {/* Full Name */}
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input input-bordered w-full min-w-0"
                  placeholder="Your full name"
                />
              </div>

              {/* Email */}
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email Address
                </label>

                <input
                  type="email"
                  value={profile.email}
                  readOnly
                  className="input input-bordered w-full min-w-0 bg-slate-100"
                />
              </div>

              {/* Phone */}
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input input-bordered w-full min-w-0"
                  placeholder="Your phone number"
                />
              </div>

              {/* Image Upload */}
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Profile Picture
                </label>

                <label className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-blue-400 bg-blue-50 px-3 py-3 text-center text-sm font-medium text-blue-700 transition hover:bg-blue-100 sm:px-4">
                  <Upload size={18} className="shrink-0" />
                  Choose Image

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={saving}
                    className="hidden"
                  />
                </label>

                <p className="mt-2 text-xs leading-5 text-slate-500">
                  JPG, PNG or other image formats. Maximum size 5 MB.
                </p>
              </div>
            </div>

            {/* Bio */}
            <div className="min-w-0">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                About Me / Bio
              </label>

              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows={4}
                maxLength={500}
                className="textarea textarea-bordered w-full min-w-0"
                placeholder="Write something about yourself..."
              />

              <p className="mt-1 text-right text-xs text-slate-400">
                {formData.bio.length}/500
              </p>
            </div>

            {/* Account Information */}
            <div className="grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2 sm:gap-5 sm:p-5">
              <div className="min-w-0">
                <p className="text-sm text-slate-500">Account Role</p>

                <p className="mt-1 wrap-break-word font-semibold capitalize text-slate-900">
                  {profile.role}
                </p>
              </div>

              <div className="min-w-0">
                <p className="text-sm text-slate-500">
                  Subscription Plan
                </p>

                <p className="mt-1 wrap-break-word font-semibold capitalize text-slate-900">
                  {profile.plan}
                </p>
              </div>
            </div>

            {/* Save Button */}
            <div className="border-t border-slate-100 pt-5">
              <button
                type="submit"
                disabled={saving}
                className="btn btn-primary flex w-full items-center justify-center gap-2 sm:ml-auto sm:w-auto sm:px-8"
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
