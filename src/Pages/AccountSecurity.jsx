import Sidebar from "../Components/Sidebar";
import SectionCard from "../Components/SectionCard";
import Toggle from "../Components/Toggle";
import SessionItem from "../Components/SessionItem";
import { useState } from "react";

export default function AccountSecurity() {
  const [authApp, setAuthApp] = useState(true);
  const [smsRecovery, setSmsRecovery] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 md:p-8 lg:p-12">

      {/* Sidebar */}
      <div className="w-full lg:w-64 shrink-0">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 space-y-10">
        <h1 className="text-2xl md:text-3xl font-bold text-white">
          Login & Security
        </h1>

        {/* Password */}
        <SectionCard title="Password">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <input className="input-box" placeholder="Current Password" />
            <div />

            <input className="input-box" placeholder="New Password" />
            <input className="input-box" placeholder="Confirm New Password" />
          </div>

          <button className="btn-primary">Update Password</button>
        </SectionCard>

        {/* Two-Factor Authentication */}
        <SectionCard title="Two-Factor Authentication">
          <div className="flex justify-between items-center mb-4">
            <p>Authenticator App</p>
            <Toggle enabled={authApp} onChange={() => setAuthApp(!authApp)} />
          </div>

          <div className="flex justify-between items-center">
            <p>SMS Recovery</p>
            <Toggle enabled={smsRecovery} onChange={() => setSmsRecovery(!smsRecovery)} />
          </div>
        </SectionCard>

        {/* Active Sessions */}
        <SectionCard title="Active Sessions">
          <div className="space-y-4">
            <SessionItem
              device="MacBook Pro – Chrome"
              location="San Francisco, USA • 192.168.1.1"
              status="Active Now"
            />
            <SessionItem
              device="iPhone 14 Pro – Safari"
              location="San Francisco, USA • Last active 2 hours ago"
              onRevoke={() => {}}
            />
            <SessionItem
              device="Windows PC – Edge"
              location="New York, USA • Last active 3 days ago"
              onRevoke={() => {}}
            />
          </div>
        </SectionCard>

        {/* Danger Zone */}
        <SectionCard title="Danger Zone">
          <div className="space-y-4">
            <button className="btn-warning">Deactivate Account</button>
            <button className="btn-danger">Delete Account</button>
          </div>
        </SectionCard>

      </div>

    </div>
  );
}
