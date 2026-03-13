import Sidebar from "../Components/Sidebar";
import SectionCard from "../Components/SectionCard";
import Toggle from "../Components/Toggle";
import SessionItem from "../Components/SessionItem";
import { useState } from "react";

export default function AccountSecurity() {
  const [authApp, setAuthApp] = useState(true);
  const [smsRecovery, setSmsRecovery] = useState(false);

  return (
    <div className="flex">

      {/* Only ONE Sidebar — works for both mobile & desktop */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 px-4 md:px-10 lg:px-14 pt-20 md:pt-10 pb-16">

        <h1 className="text-2xl md:text-3xl font-bold text-white mb-10">
          Login & Security
        </h1>

        <div className="space-y-10">

          {/* Password */}
          <SectionCard title="Password">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <input className="input-box w-full bg-transparent border border-gray-600 rounded-lg px-3 py-2 text-white" placeholder="Current Password" />
              <div />

              <input className="input-box w-full bg-transparent border border-gray-600 rounded-lg px-3 py-2 text-white" placeholder="New Password" />
              <input className="input-box w-full bg-transparent border border-gray-600 rounded-lg px-3 py-2 text-white" placeholder="Confirm New Password" />
            </div>

            <button className="btn-primary mt-6 px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-blue-500 transition-all">Update Password</button>
          </SectionCard>

          {/* Two-Factor Authentication */}
          <SectionCard title="Two-Factor Authentication">
            <div className="flex justify-between items-center mb-4">
              <p>Authenticator App</p>
              <Toggle enabled={authApp} onChange={() => setAuthApp(!authApp)} />
            </div>

            <div className="flex justify-between items-center">
              <p>SMS Recovery</p>
              <Toggle
                enabled={smsRecovery}
                onChange={() => setSmsRecovery(!smsRecovery)}
              />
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
            <div className="flex flex-col gap-3 mt-3">
              <button className="btn-warning text-yellow-500 w-fit">Deactivate Account</button>
              <button className="btn-danger text-red-700 w-fit">Delete Account</button>
            </div>
          </SectionCard>

        </div>
      </main>
    </div>
  );
}
