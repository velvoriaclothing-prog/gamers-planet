import React, { useState, useEffect } from 'react';
import { Database, Cloud, RefreshCw, CheckCircle2, ShieldCheck, HardDrive, AlertCircle } from 'lucide-react';
import { DatabaseStatus } from '../../types/index.js';
import { api } from '../../utils/api.js';

export const AdminDatabase: React.FC = () => {
  const [status, setStatus] = useState<DatabaseStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [syncNotice, setSyncNotice] = useState<{ type: 'success' | 'info' | 'error'; text: string } | null>(null);

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const data = await api.getDatabaseStatus();
      setStatus(data);
    } catch (err: any) {
      console.error('Failed to get database status:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleManualSync = async () => {
    setSyncing(true);
    setSyncNotice(null);
    try {
      const res = await api.syncDatabase();
      if (res.status) setStatus(res.status);
      if (res.success) {
        setSyncNotice({ type: 'success', text: res.message || 'Successfully synced cloud data with Firebase Firestore!' });
      } else {
        setSyncNotice({ type: 'info', text: res.message || 'Firebase Firestore is not configured in this environment. Operating on local storage cache.' });
      }
      setTimeout(() => setSyncNotice(null), 5000);
    } catch (err: any) {
      setSyncNotice({ type: 'error', text: 'Sync failed: ' + (err.message || 'Unknown error') });
    } finally {
      setSyncing(false);
    }
  };

  const isCloudConnected = Boolean(status?.firebaseConnected);

  return (
    <div className="space-y-6">
      {/* Overview Banner */}
      <div className={`p-6 rounded-2xl bg-gradient-to-r from-[#0d1424] to-[#12192b] border relative overflow-hidden ${isCloudConnected ? 'border-emerald-500/30' : 'border-amber-500/30'}`}>
        <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none ${isCloudConnected ? 'bg-emerald-500/5' : 'bg-amber-500/5'}`} />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${isCloudConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              <span className={`text-xs font-bold uppercase tracking-wider ${isCloudConnected ? 'text-emerald-400' : 'text-amber-400'}`}>
                {loading ? 'Checking Database Status...' : isCloudConnected ? 'Persistent Cloud Database Active' : 'Local Storage Cache Active'}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              {isCloudConnected ? <Cloud className="w-6 h-6 text-emerald-400" /> : <HardDrive className="w-6 h-6 text-amber-400" />}
              {isCloudConnected ? 'Firebase Firestore Live Persistence' : 'Server Data Cache & Cloud Sync'}
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl">
              {isCloudConnected
                ? 'All bundles, reviews, channels, settings, and access codes are automatically saved to Google Cloud Firebase Firestore and persist across deployments.'
                : 'Currently storing data in the active server JSON cache. To persist admin edits across serverless cold starts or Vercel redeployments, set FIREBASE_PROJECT_ID and FIREBASE_API_KEY in environment variables.'}
            </p>
          </div>

          <button
            onClick={handleManualSync}
            disabled={syncing || loading}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] cursor-pointer self-start sm:self-auto"
          >
            <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
            <span>{syncing ? 'Syncing Cloud...' : isCloudConnected ? 'Force Cloud Sync' : 'Check & Sync Cloud'}</span>
          </button>
        </div>

        {syncNotice && (
          <div
            className={`mt-4 p-3 rounded-xl border text-xs flex items-center gap-2 ${
              syncNotice.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : syncNotice.type === 'error'
                  ? 'bg-red-500/10 border-red-500/30 text-red-300'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
            }`}
          >
            {syncNotice.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{syncNotice.text}</span>
          </div>
        )}
      </div>

      {/* Database Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#0d111c] border border-white/10 space-y-1">
          <div className="text-slate-400 text-xs flex items-center gap-1.5">
            <Database className="w-4 h-4 text-amber-400" />
            <span>Storage Provider</span>
          </div>
          <p className="text-base font-bold text-white">
            {status?.provider || 'Local File Cache'}
          </p>
          <span className={`text-[10px] font-medium ${isCloudConnected ? 'text-emerald-400' : 'text-amber-400'}`}>
            {isCloudConnected ? 'Cloud Persistent' : 'Local Cache Mode'}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#0d111c] border border-white/10 space-y-1">
          <div className="text-slate-400 text-xs flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span>Firebase Project</span>
          </div>
          <p className="text-xs font-mono font-bold text-slate-200 truncate" title={status?.projectId || 'Not configured'}>
            {status?.projectId || 'Not Configured'}
          </p>
          <span className="text-[10px] text-slate-400">
            {isCloudConnected ? 'Google Cloud Platform' : 'Add env vars to connect'}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#0d111c] border border-white/10 space-y-1">
          <div className="text-slate-400 text-xs flex items-center gap-1.5">
            <HardDrive className="w-4 h-4 text-purple-400" />
            <span>Synced Records</span>
          </div>
          <p className="text-base font-bold text-white">
            {(status?.bundlesCount || 0) + (status?.channelsCount || 0) + (status?.reviewsCount || 0) + (status?.keysCount || 0)} Documents
          </p>
          <span className="text-[10px] text-slate-400">
            {status?.bundlesCount || 0} Bundles • {status?.reviewsCount || 0} Reviews
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#0d111c] border border-white/10 space-y-1">
          <div className="text-slate-400 text-xs flex items-center gap-1.5">
            <RefreshCw className="w-4 h-4 text-emerald-400" />
            <span>Last Sync Check</span>
          </div>
          <p className="text-xs font-semibold text-slate-200">
            {status?.lastSyncTime ? new Date(status.lastSyncTime).toLocaleTimeString() : 'Just now'}
          </p>
          <span className={`text-[10px] ${isCloudConnected ? 'text-emerald-400' : 'text-slate-400'}`}>
            {isCloudConnected ? 'Bi-directional mirror active' : 'Local store active'}
          </span>
        </div>
      </div>

      {/* Deployment & Persistence Guide */}
      <div className="p-6 rounded-2xl bg-[#0d111c] border border-white/10 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          Cloud Deployment & Data Preservation Architecture
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300">
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-1.5">
            <span className="text-amber-400 font-bold block">1. Cloud Source of Truth</span>
            <p className="text-slate-400 leading-relaxed">
              When Firebase is connected, admin creates, updates, and deletes write straight to Firestore collections (<code className="text-slate-300">bundles</code>, <code className="text-slate-300">channels</code>, <code className="text-slate-300">reviews</code>, <code className="text-slate-300">settings</code>, <code className="text-slate-300">keys</code>).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-1.5">
            <span className="text-amber-400 font-bold block">2. Automatic Reconnection</span>
            <p className="text-slate-400 leading-relaxed">
              When serverless functions cold-start or your deployment restarts, the server connects to Firestore and rehydrates your saved bundles and settings automatically.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-1.5">
            <span className="text-amber-400 font-bold block">3. Safe Media Backups</span>
            <p className="text-slate-400 leading-relaxed">
              Connect GitHub Storage under the Media tab so uploaded images and gameplay videos commit directly to your repository and stay online permanently across redeploys.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
