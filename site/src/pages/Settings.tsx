import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Lock, 
  User, 
  Globe, 
  Database, 
  Shield,
  Save,
  Check
} from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [autoModeration, setAutoModeration] = useState(true);
  const [dataRetention, setDataRetention] = useState('90');
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);

  const handleSaveSettings = () => {
    // Save settings logic would go here
    setShowSaveSuccess(true);
    setTimeout(() => {
      setShowSaveSuccess(false);
    }, 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="mt-1 text-sm text-surface-500">
          Configure the admin panel and platform settings
        </p>
      </div>

      <div className="card overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-4">
          <div className="md:col-span-1 bg-surface-50 p-4 md:p-6 border-b md:border-b-0 md:border-r border-surface-200">
            <nav className="space-y-1">
              <button
                className={`flex w-full items-center rounded-md px-3 py-2 text-sm font-medium ${
                  activeTab === 'general'
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-surface-700 hover:bg-surface-100 hover:text-surface-900'
                }`}
                onClick={() => setActiveTab('general')}
              >
                <SettingsIcon
                  className={`mr-3 h-5 w-5 ${
                    activeTab === 'general' ? 'text-primary-500' : 'text-surface-400'
                  }`}
                />
                <span>General</span>
              </button>

              <button
                className={`flex w-full items-center rounded-md px-3 py-2 text-sm font-medium ${
                  activeTab === 'notifications'
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-surface-700 hover:bg-surface-100 hover:text-surface-900'
                }`}
                onClick={() => setActiveTab('notifications')}
              >
                <Bell
                  className={`mr-3 h-5 w-5 ${
                    activeTab === 'notifications' ? 'text-primary-500' : 'text-surface-400'
                  }`}
                />
                <span>Notifications</span>
              </button>

              <button
                className={`flex w-full items-center rounded-md px-3 py-2 text-sm font-medium ${
                  activeTab === 'security'
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-surface-700 hover:bg-surface-100 hover:text-surface-900'
                }`}
                onClick={() => setActiveTab('security')}
              >
                <Lock
                  className={`mr-3 h-5 w-5 ${
                    activeTab === 'security' ? 'text-primary-500' : 'text-surface-400'
                  }`}
                />
                <span>Security</span>
              </button>

              <button
                className={`flex w-full items-center rounded-md px-3 py-2 text-sm font-medium ${
                  activeTab === 'team'
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-surface-700 hover:bg-surface-100 hover:text-surface-900'
                }`}
                onClick={() => setActiveTab('team')}
              >
                <User
                  className={`mr-3 h-5 w-5 ${
                    activeTab === 'team' ? 'text-primary-500' : 'text-surface-400'
                  }`}
                />
                <span>Team Management</span>
              </button>

              <button
                className={`flex w-full items-center rounded-md px-3 py-2 text-sm font-medium ${
                  activeTab === 'integrations'
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-surface-700 hover:bg-surface-100 hover:text-surface-900'
                }`}
                onClick={() => setActiveTab('integrations')}
              >
                <Globe
                  className={`mr-3 h-5 w-5 ${
                    activeTab === 'integrations' ? 'text-primary-500' : 'text-surface-400'
                  }`}
                />
                <span>Integrations</span>
              </button>

              <button
                className={`flex w-full items-center rounded-md px-3 py-2 text-sm font-medium ${
                  activeTab === 'data'
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-surface-700 hover:bg-surface-100 hover:text-surface-900'
                }`}
                onClick={() => setActiveTab('data')}
              >
                <Database
                  className={`mr-3 h-5 w-5 ${
                    activeTab === 'data' ? 'text-primary-500' : 'text-surface-400'
                  }`}
                />
                <span>Data Management</span>
              </button>

              <button
                className={`flex w-full items-center rounded-md px-3 py-2 text-sm font-medium ${
                  activeTab === 'moderation'
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-surface-700 hover:bg-surface-100 hover:text-surface-900'
                }`}
                onClick={() => setActiveTab('moderation')}
              >
                <Shield
                  className={`mr-3 h-5 w-5 ${
                    activeTab === 'moderation' ? 'text-primary-500' : 'text-surface-400'
                  }`}
                />
                <span>Moderation Settings</span>
              </button>
            </nav>
          </div>

          <div className="md:col-span-3 p-4 md:p-6">
            {/* General Settings */}
            {activeTab === 'general' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-surface-900">General Settings</h3>
                  <p className="mt-1 text-sm text-surface-500">
                    Configure general platform settings
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-surface-700">
                      Platform Name
                    </label>
                    <input
                      type="text"
                      className="mt-1 input"
                      defaultValue="EcoShare"
                    />
                    <p className="mt-1 text-xs text-surface-500">
                      This will be displayed in the header and emails
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-surface-700">
                      Admin Email
                    </label>
                    <input
                      type="email"
                      className="mt-1 input"
                      defaultValue="admin@ecoshare.com"
                    />
                    <p className="mt-1 text-xs text-surface-500">
                      Primary contact email for admin notifications
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-surface-700">
                      Default Language
                    </label>
                    <select className="mt-1 select">
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                      <option value="zh">Chinese</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-surface-700">
                      Timezone
                    </label>
                    <select className="mt-1 select">
                      <option value="utc">UTC</option>
                      <option value="est">Eastern Time (EST)</option>
                      <option value="cst">Central Time (CST)</option>
                      <option value="mst">Mountain Time (MST)</option>
                      <option value="pst">Pacific Time (PST)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Settings */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-surface-900">Notification Preferences</h3>
                  <p className="mt-1 text-sm text-surface-500">
                    Configure how and when you receive notifications
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-surface-900">Enable Notifications</p>
                      <p className="text-xs text-surface-500">
                        Receive real-time notifications for important events
                      </p>
                    </div>
                    <div className="relative inline-block w-10 align-middle select-none">
                      <input
                        type="checkbox"
                        name="toggle"
                        id="toggle-notifications"
                        className="sr-only"
                        checked={notificationsEnabled}
                        onChange={() => setNotificationsEnabled(!notificationsEnabled)}
                      />
                      <label
                        htmlFor="toggle-notifications"
                        className={`block h-6 rounded-full cursor-pointer transition-colors ${
                          notificationsEnabled ? 'bg-primary-600' : 'bg-surface-300'
                        }`}
                      >
                        <span
                          className={`block h-4 w-4 mt-1 ml-1 rounded-full transition-transform duration-200 ease-in-out bg-white ${
                            notificationsEnabled ? 'transform translate-x-4' : ''
                          }`}
                        ></span>
                      </label>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-surface-900">Email Alerts</p>
                      <p className="text-xs text-surface-500">
                        Receive email notifications for critical issues
                      </p>
                    </div>
                    <div className="relative inline-block w-10 align-middle select-none">
                      <input
                        type="checkbox"
                        name="toggle"
                        id="toggle-email"
                        className="sr-only"
                        checked={emailAlerts}
                        onChange={() => setEmailAlerts(!emailAlerts)}
                      />
                      <label
                        htmlFor="toggle-email"
                        className={`block h-6 rounded-full cursor-pointer transition-colors ${
                          emailAlerts ? 'bg-primary-600' : 'bg-surface-300'
                        }`}
                      >
                        <span
                          className={`block h-4 w-4 mt-1 ml-1 rounded-full transition-transform duration-200 ease-in-out bg-white ${
                            emailAlerts ? 'transform translate-x-4' : ''
                          }`}
                        ></span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-surface-900 mb-2">
                      Notification Types
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <input
                          id="notify-users"
                          name="notification-type"
                          type="checkbox"
                          className="h-4 w-4 rounded border-surface-300 text-primary-600 focus:ring-primary-500"
                          defaultChecked
                        />
                        <label
                          htmlFor="notify-users"
                          className="ml-2 text-sm text-surface-700"
                        >
                          New user registrations
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                          id="notify-reports"
                          name="notification-type"
                          type="checkbox"
                          className="h-4 w-4 rounded border-surface-300 text-primary-600 focus:ring-primary-500"
                          defaultChecked
                        />
                        <label
                          htmlFor="notify-reports"
                          className="ml-2 text-sm text-surface-700"
                        >
                          New abuse reports
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                          id="notify-biggs"
                          name="notification-type"
                          type="checkbox"
                          className="h-4 w-4 rounded border-surface-300 text-primary-600 focus:ring-primary-500"
                          defaultChecked
                        />
                        <label
                          htmlFor="notify-biggs"
                          className="ml-2 text-sm text-surface-700"
                        >
                          Biggs incidents
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                          id="notify-content"
                          name="notification-type"
                          type="checkbox"
                          className="h-4 w-4 rounded border-surface-300 text-primary-600 focus:ring-primary-500"
                          defaultChecked
                        />
                        <label
                          htmlFor="notify-content"
                          className="ml-2 text-sm text-surface-700"
                        >
                          Content flagged for review
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                          id="notify-system"
                          name="notification-type"
                          type="checkbox"
                          className="h-4 w-4 rounded border-surface-300 text-primary-600 focus:ring-primary-500"
                          defaultChecked
                        />
                        <label
                          htmlFor="notify-system"
                          className="ml-2 text-sm text-surface-700"
                        >
                          System alerts
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-surface-900">Security Settings</h3>
                  <p className="mt-1 text-sm text-surface-500">
                    Configure security and authentication options
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-surface-900">Two-Factor Authentication</p>
                      <p className="text-xs text-surface-500">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                    <div className="relative inline-block w-10 align-middle select-none">
                      <input
                        type="checkbox"
                        name="toggle"
                        id="toggle-2fa"
                        className="sr-only"
                        checked={twoFactorAuth}
                        onChange={() => setTwoFactorAuth(!twoFactorAuth)}
                      />
                      <label
                        htmlFor="toggle-2fa"
                        className={`block h-6 rounded-full cursor-pointer transition-colors ${
                          twoFactorAuth ? 'bg-primary-600' : 'bg-surface-300'
                        }`}
                      >
                        <span
                          className={`block h-4 w-4 mt-1 ml-1 rounded-full transition-transform duration-200 ease-in-out bg-white ${
                            twoFactorAuth ? 'transform translate-x-4' : ''
                          }`}
                        ></span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-surface-700">
                      Session Timeout (minutes)
                    </label>
                    <input
                      type="number"
                      className="mt-1 input"
                      defaultValue={30}
                      min={5}
                      max={120}
                    />
                    <p className="mt-1 text-xs text-surface-500">
                      Automatically log out after period of inactivity
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-surface-700">
                      Password Policy
                    </label>
                    <select className="mt-1 select">
                      <option value="standard">Standard (8+ chars, 1 number)</option>
                      <option value="strong">Strong (10+ chars, mixed case, numbers)</option>
                      <option value="very-strong">Very Strong (12+ chars, mixed case, numbers, symbols)</option>
                    </select>
                  </div>

                  <div>
                    <button className="btn btn-outline">
                      <Lock className="mr-2 h-4 w-4" />
                      Change Admin Password
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Team Management */}
            {activeTab === 'team' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-surface-900">Team Management</h3>
                  <p className="mt-1 text-sm text-surface-500">
                    Manage admin team members and permissions
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-end">
                    <button className="btn btn-primary">
                      <User className="mr-2 h-4 w-4" />
                      Add Team Member
                    </button>
                  </div>

                  <div className="overflow-hidden rounded-md border border-surface-200">
                    <table className="min-w-full divide-y divide-surface-200">
                      <thead className="bg-surface-50">
                        <tr>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-surface-500"
                          >
                            Name
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-surface-500"
                          >
                            Role
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-surface-500"
                          >
                            Status
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-surface-500"
                          >
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-surface-200 bg-white">
                        <tr>
                          <td className="whitespace-nowrap px-6 py-4">
                            <div className="flex items-center">
                              <div className="h-8 w-8 rounded-full bg-surface-200 flex items-center justify-center">
                                <span className="text-xs font-medium text-surface-600">AU</span>
                              </div>
                              <div className="ml-3">
                                <p className="text-sm font-medium text-surface-900">Admin User</p>
                                <p className="text-xs text-surface-500">admin@ecoshare.com</p>
                              </div>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 text-sm text-surface-900">
                            Super Admin
                          </td>
                          <td className="whitespace-nowrap px-6 py-4">
                            <span className="badge badge-green">Active</span>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 text-sm text-surface-900">
                            <button className="text-primary-600 hover:text-primary-900">
                              Edit
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="whitespace-nowrap px-6 py-4">
                            <div className="flex items-center">
                              <div className="h-8 w-8 rounded-full bg-surface-200 flex items-center justify-center">
                                <span className="text-xs font-medium text-surface-600">MC</span>
                              </div>
                              <div className="ml-3">
                                <p className="text-sm font-medium text-surface-900">Michael Chen</p>
                                <p className="text-xs text-surface-500">michael@ecoshare.com</p>
                              </div>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 text-sm text-surface-900">
                            Moderator
                          </td>
                          <td className="whitespace-nowrap px-6 py-4">
                            <span className="badge badge-green">Active</span>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 text-sm text-surface-900">
                            <button className="text-primary-600 hover:text-primary-900">
                              Edit
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="whitespace-nowrap px-6 py-4">
                            <div className="flex items-center">
                              <div className="h-8 w-8 rounded-full bg-surface-200 flex items-center justify-center">
                                <span className="text-xs font-medium text-surface-600">SJ</span>
                              </div>
                              <div className="ml-3">
                                <p className="text-sm font-medium text-surface-900">Sarah Johnson</p>
                                <p className="text-xs text-surface-500">sarah@ecoshare.com</p>
                              </div>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 text-sm text-surface-900">
                            Content Manager
                          </td>
                          <td className="whitespace-nowrap px-6 py-4">
                            <span className="badge badge-yellow">Away</span>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 text-sm text-surface-900">
                            <button className="text-primary-600 hover:text-primary-900">
                              Edit
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Moderation Settings */}
            {activeTab === 'moderation' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-surface-900">Moderation Settings</h3>
                  <p className="mt-1 text-sm text-surface-500">
                    Configure content moderation preferences
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-surface-900">Automatic Content Moderation</p>
                      <p className="text-xs text-surface-500">
                        Use AI to automatically filter inappropriate content
                      </p>
                    </div>
                    <div className="relative inline-block w-10 align-middle select-none">
                      <input
                        type="checkbox"
                        name="toggle"
                        id="toggle-automod"
                        className="sr-only"
                        checked={autoModeration}
                        onChange={() => setAutoModeration(!autoModeration)}
                      />
                      <label
                        htmlFor="toggle-automod"
                        className={`block h-6 rounded-full cursor-pointer transition-colors ${
                          autoModeration ? 'bg-primary-600' : 'bg-surface-300'
                        }`}
                      >
                        <span
                          className={`block h-4 w-4 mt-1 ml-1 rounded-full transition-transform duration-200 ease-in-out bg-white ${
                            autoModeration ? 'transform translate-x-4' : ''
                          }`}
                        ></span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-surface-700">
                      Moderation Sensitivity
                    </label>
                    <select className="mt-1 select">
                      <option value="low">Low - Flag only clearly inappropriate content</option>
                      <option value="medium" selected>Medium - Balanced approach</option>
                      <option value="high">High - Strict content filtering</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-surface-700">
                      Content Review Queue Limit
                    </label>
                    <input
                      type="number"
                      className="mt-1 input"
                      defaultValue={100}
                      min={10}
                      max={500}
                    />
                    <p className="mt-1 text-xs text-surface-500">
                      Maximum number of items in the review queue before overflow alerts
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1">
                      Blocked Keywords
                    </label>
                    <textarea
                      className="input h-32"
                      placeholder="Enter keywords separated by commas"
                      defaultValue="spam, scam, offensive, inappropriate, [redacted]"
                    ></textarea>
                    <p className="mt-1 text-xs text-surface-500">
                      Content containing these keywords will be automatically flagged
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Data Management */}
            {activeTab === 'data' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-surface-900">Data Management</h3>
                  <p className="mt-1 text-sm text-surface-500">
                    Configure data handling and retention policies
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-surface-700">
                      Data Retention Period (days)
                    </label>
                    <input
                      type="number"
                      className="mt-1 input"
                      value={dataRetention}
                      onChange={(e) => setDataRetention(e.target.value)}
                      min={30}
                      max={365}
                    />
                    <p className="mt-1 text-xs text-surface-500">
                      How long to keep inactive user data before automatic anonymization
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-surface-700">
                      Database Backup Frequency
                    </label>
                    <select className="mt-1 select">
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <button className="btn btn-outline">
                      <Database className="mr-2 h-4 w-4" />
                      Export Platform Data
                    </button>
                  </div>

                  <div className="bg-warning-50 p-4 rounded-md">
                    <h4 className="text-sm font-medium text-warning-800">Data Cleanup</h4>
                    <p className="mt-1 text-xs text-warning-700">
                      Warning: These actions permanently remove data and cannot be undone.
                    </p>
                    <div className="mt-3 space-y-2">
                      <button className="btn btn-outline text-warning-700 border-warning-300 hover:bg-warning-100">
                        Clear Inactive Users
                      </button>
                      <button className="btn btn-outline text-warning-700 border-warning-300 hover:bg-warning-100">
                        Purge Rejected Content
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Integrations */}
            {activeTab === 'integrations' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-surface-900">Integrations</h3>
                  <p className="mt-1 text-sm text-surface-500">
                    Connect with external services and APIs
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="border rounded-md overflow-hidden">
                    <div className="bg-surface-50 px-4 py-3 flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded bg-surface-200 flex items-center justify-center">
                          <SettingsIcon className="h-5 w-5 text-surface-600" />
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-surface-900">Google Maps API</p>
                          <p className="text-xs text-surface-500">Location services integration</p>
                        </div>
                      </div>
                      <div className="badge badge-green">Connected</div>
                    </div>
                    <div className="px-4 py-3 border-t border-surface-200">
                      <div className="flex items-center justify-between">
                        <button className="text-sm text-primary-600 hover:text-primary-700">Configure</button>
                        <button className="text-sm text-error-600 hover:text-error-700">Disconnect</button>
                      </div>
                    </div>
                  </div>

                  <div className="border rounded-md overflow-hidden">
                    <div className="bg-surface-50 px-4 py-3 flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded bg-surface-200 flex items-center justify-center">
                          <Bell className="h-5 w-5 text-surface-600" />
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-surface-900">Email Service</p>
                          <p className="text-xs text-surface-500">Notification delivery service</p>
                        </div>
                      </div>
                      <div className="badge badge-green">Connected</div>
                    </div>
                    <div className="px-4 py-3 border-t border-surface-200">
                      <div className="flex items-center justify-between">
                        <button className="text-sm text-primary-600 hover:text-primary-700">Configure</button>
                        <button className="text-sm text-error-600 hover:text-error-700">Disconnect</button>
                      </div>
                    </div>
                  </div>

                  <div className="border rounded-md overflow-hidden">
                    <div className="bg-surface-50 px-4 py-3 flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded bg-surface-200 flex items-center justify-center">
                          <Shield className="h-5 w-5 text-surface-600" />
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-surface-900">Content Moderation API</p>
                          <p className="text-xs text-surface-500">AI-powered moderation service</p>
                        </div>
                      </div>
                      <div className="badge badge-gray">Not Connected</div>
                    </div>
                    <div className="px-4 py-3 border-t border-surface-200">
                      <button className="btn btn-outline">Connect Service</button>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button className="btn btn-primary">
                      <Globe className="mr-2 h-4 w-4" />
                      Add New Integration
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center justify-end border-t border-surface-200 pt-6">
              <div className="flex items-center">
                {showSaveSuccess && (
                  <div className="mr-4 flex items-center text-success-600 animate-fade-in">
                    <Check className="mr-1 h-4 w-4" />
                    <span className="text-sm">Settings saved successfully</span>
                  </div>
                )}
                <button className="btn btn-primary" onClick={handleSaveSettings}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;