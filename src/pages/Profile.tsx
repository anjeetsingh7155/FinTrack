import React, { useState, useEffect } from 'react';
import { User, LogOut, CheckCircle, AlertCircle, Shield, Receipt, IndianRupee } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { profileApi, ProfileResponse } from '../services/api';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const Profile: React.FC = () => {
  const { user, logout, updateUser } = useAuth();

  const [profileData, setProfileData] = useState<ProfileResponse | null>(null);

  // Edit info form state
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [infoSuccess, setInfoSuccess] = useState<string | null>(null);
  const [infoError, setInfoError] = useState<string | null>(null);
  const [updatingInfo, setUpdatingInfo] = useState(false);

  // Change password form state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwdSuccess, setPwdSuccess] = useState<string | null>(null);
  const [pwdError, setPwdError] = useState<string | null>(null);
  const [updatingPwd, setUpdatingPwd] = useState(false);

  const fetchProfileDetails = async () => {
    try {
      const res = await profileApi.getProfile();
      setProfileData(res);
      setName(res.user.name);
      setEmail(res.user.email);
    } catch (err: any) {
      console.error('Failed to load profile stats:', err);
    }
  };

  useEffect(() => {
    fetchProfileDetails();
  }, []);

  const getInitials = (userName?: string) => {
    if (!userName) return 'U';
    return userName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleUpdateInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    setInfoSuccess(null);
    setInfoError(null);

    if (!name.trim() || !email.trim()) {
      setInfoError('Name and email cannot be empty');
      return;
    }

    try {
      setUpdatingInfo(true);
      const res = await profileApi.updateProfile({ name, email });
      updateUser(res.user);
      setInfoSuccess('Profile details updated successfully');
    } catch (err: any) {
      setInfoError(err.response?.data?.message || 'Failed to update profile details');
    } finally {
      setUpdatingInfo(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdSuccess(null);
    setPwdError(null);

    if (!currentPassword || !newPassword) {
      setPwdError('Please enter both current and new password');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPwdError('New password and confirm password do not match');
      return;
    }

    if (newPassword.length < 6) {
      setPwdError('New password must be at least 6 characters');
      return;
    }

    try {
      setUpdatingPwd(true);
      await profileApi.updateProfile({ currentPassword, newPassword });
      setPwdSuccess('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      setPwdError(err.response?.data?.message || 'Failed to change password');
    } finally {
      setUpdatingPwd(false);
    }
  };

  return (
    <main className="flex-1 overflow-y-auto pb-20 lg:pb-8">
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Account Profile</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your profile details, security, and account preferences.
          </p>
        </div>

        {/* Profile Card Header */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700/60 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="w-20 h-20 rounded-2xl bg-teal-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-lg shadow-teal-600/30">
              {getInitials(user?.name)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user?.name}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{user?.email}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
                Member since:{' '}
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString('en-IN', {
                      month: 'long',
                      year: 'numeric',
                    })
                  : 'N/A'}
              </p>
            </div>
          </div>

          <Button variant="danger" onClick={logout} className="shrink-0 cursor-pointer">
            <LogOut size={16} />
            <span>Sign Out</span>
          </Button>
        </div>

        {/* Lifetime Activity Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
              <Receipt size={24} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Total Expenses Logged
              </p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                {profileData ? profileData.stats.totalExpensesCount : '...'}
              </h3>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <IndianRupee size={24} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Total Amount Tracked
              </p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                ₹{profileData ? profileData.stats.totalAmountSpent.toLocaleString('en-IN') : '...'}
              </h3>
            </div>
          </div>
        </div>

        {/* Update Profile Form */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700/60 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-700/60 pb-3">
            <User className="text-teal-600 dark:text-teal-400" size={20} />
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Personal Information
            </h3>
          </div>

          {infoSuccess && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-xs font-medium border border-teal-200 dark:border-teal-800">
              <CheckCircle size={16} />
              <span>{infoSuccess}</span>
            </div>
          )}

          {infoError && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs font-medium border border-rose-200 dark:border-rose-800">
              <AlertCircle size={16} />
              <span>{infoError}</span>
            </div>
          )}

          <form onSubmit={handleUpdateInfo} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button type="submit" disabled={updatingInfo} size="sm">
                {updatingInfo ? 'Saving...' : 'Update Details'}
              </Button>
            </div>
          </form>
        </div>

        {/* Change Password Form */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700/60 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-700/60 pb-3">
            <Shield className="text-teal-600 dark:text-teal-400" size={20} />
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Security & Password
            </h3>
          </div>

          {pwdSuccess && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-xs font-medium border border-teal-200 dark:border-teal-800">
              <CheckCircle size={16} />
              <span>{pwdSuccess}</span>
            </div>
          )}

          {pwdError && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs font-medium border border-rose-200 dark:border-rose-800">
              <AlertCircle size={16} />
              <span>{pwdError}</span>
            </div>
          )}

          <form onSubmit={handleChangePassword} className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              placeholder="••••••••"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="New Password"
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <Input
                label="Confirm New Password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button type="submit" disabled={updatingPwd} size="sm">
                {updatingPwd ? 'Updating...' : 'Change Password'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};
