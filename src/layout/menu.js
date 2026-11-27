import { LayoutGrid, CheckSquare, Bot, GitBranch, DollarSign, Bell, CreditCard, Wallet2, Shield, PiggyBank, Landmark } from 'lucide-react'

export const menu = [
  { to: '/', label: 'DashBoard', icon: LayoutGrid },


  { to: '/Banking', label: 'Banking', icon: Landmark, children: [
    { to: '/Banking/update-mobile', label: 'Update Mobile Number' },
    { to: '/Banking/update-aadhaar', label: 'Update Aadhaar' },
    { to: '/Banking/update-address', label: 'Update Address' },
    { to: '/Banking/transfer-account', label: 'Transfer Account' },
  ], },


  { to: '/Wallet', label: 'Wallet', icon: Wallet2, children: [
    { to: '/Wallet/balance', label: 'Wallet Balance' },
    { to: '/Wallet/add-money', label: 'Add Money' },
    { to: '/Wallet/send-money', label: 'Send Money' },
    { to: '/Wallet/withdraw-to-bank', label: 'Withdraw to Bank' },
    { to: '/Wallet/transactions', label: 'Wallet Transactions' },
    { to: '/Wallet/limits', label: 'Wallet Limits' },
  ], },


  { to: '/Accounts', label: 'Accounts', icon: PiggyBank, children: [
    { to: '/Accounts/my-accounts', label: 'My Accounts' },
    { to: '/Accounts/details', label: 'Account Details' },
    { to: '/Accounts/balance', label: 'Account Balance' },
    { to: '/Accounts/statement', label: 'Account Statement' },
    { to: '/Accounts/limits', label: 'Account Limits' },
    { to: '/Accounts/status', label: 'Account Status' },
    { to: '/Accounts/open', label: 'Open Account' },
    { to: '/Accounts/close', label: 'Close Account' },
  ], },


  { to: '/Transfer', label: 'Transfer', icon: DollarSign, children: [
    { to: '/Transfer/internal', label: 'Internal Bank Transfers' },
    { to: '/Transfer/external', label: 'External Bank Transfers (Simulated)' },
    { to: '/Transfer/confirmation', label: 'Transfer Confirmation' },
    { to: '/Transfer/reference-number', label: 'Transaction Reference Number' },
    { to: '/Transfer/daily-limits', label: 'Daily Transfer Limits' },
    { to: '/Transfer/per-transaction-limits', label: 'Per-Transaction Limits' },
    { to: '/Transfer/scheduled', label: 'Scheduled Transfers' },
    { to: '/Transfer/cancellation', label: 'Transfer Cancellation' },
  ], },


  { to: '/Beneficieries', label: 'Beneficieries', icon: CheckSquare, children: [
    { to: '/Beneficieries/add', label: 'Add Beneficiary' },
    { to: '/Beneficieries/manage', label: 'Manage Beneficiaries' },
    { to: '/Beneficieries/verification', label: 'Beneficiary Verification' },
    { to: '/Beneficieries/cooling-period', label: 'Beneficiary Cooling Period' },
    { to: '/Beneficieries/activate', label: 'Activate Beneficiary' },
    { to: '/Beneficieries/remove', label: 'Remove Beneficiary' },
    { to: '/Beneficieries/limits', label: 'Beneficiary-Specific Limits' },
    { to: '/Beneficieries/modification-history', label: 'Modification History' },
  ], },


  { to: '/Transactions', label: 'Transactions', icon: GitBranch,children: [
    { to: '/Transactions/deposits-withdrawals', label: 'Deposits / withdrawals' },
    { to: '/Transactions/history', label: 'Transaction History' },
    { to: '/Transactions/statements', label: 'Download Statements' },
    { to: '/Transactions/status', label: 'Pending Trans Status' },
    { to: '/Transactions/failed', label: 'Failed Transactions' },
    { to: '/Transactions/reversed', label: 'Reversed Transactions' },
  ],},


  { to: '/Cards', label: 'Cards', icon: CreditCard, children: [
    { to: '/Cards/virtual-debit-cards', label: 'Virtual Debit Cards' },
    { to: '/Cards/activation', label: 'Card Activation' },
    { to: '/Cards/blocking', label: 'Card Blocking' },
    { to: '/Cards/atm-limits', label: 'ATM Transaction Limits' },
    { to: '/Cards/online-limits', label: 'Online Transaction Limits' },
    { to: '/Cards/freeze-unfreeze', label: 'Freeze / Unfreeze Card' },
  ], },


  { to: '/Notifications', label: 'Notifications', icon: Bell, children: [
    { id: 'transaction-alerts', label: 'Transaction Alerts', type: 'toggle' },
    { id: 'login-alerts', label: 'Login Alerts', type: 'toggle' },
    { id: 'beneficiary-alerts', label: 'Beneficiary Alerts', type: 'toggle' },
    { id: 'email-notifications', label: 'Email Notifications', type: 'toggle' },
    { id: 'sms-notifications', label: 'SMS Notifications', type: 'toggle' },
    { id: 'push-notifications', label: 'Push Notifications', type: 'toggle' },
  ], },


  { to: '/Disputes', label: 'Support & Disputes', icon: Bot, children: [
    { to: '/Disputes/raise', label: 'Raise Transaction Dispute' },
    { to: '/Disputes/unauthorized-transaction', label: 'Report Unauthorized Transaction' },
    { to: '/Disputes/track', label: 'Track Dispute Status' },
    { to: '/Disputes/documents', label: 'Submit Supporting Documents' },
    { to: '/Disputes/investigation', label: 'Investigation Status' },
    { to: '/Disputes/refunds', label: 'Refund Management' },
    { to: '/Disputes/reversals', label: 'Reversal Management' },
  ], },


  { to: '/Security', label: 'Security Center', icon: Shield, children: [
    { to: '/Security/change-password', label: 'Change Password' },
    { to: '/Security/two-factor-authentication', label: 'Two-Factor Authentication' },
    { to: '/Security/trusted-devices', label: 'Trusted Devices' },
    { to: '/Security/active-sessions', label: 'Active Sessions' },
    { to: '/Security/sign-out-all-devices', label: 'Sign Out of All Devices' },
    { to: '/Security/activity', label: 'Security Activity' },
    { to: '/Security/report-suspicious-activity', label: 'Report Suspicious Activity' },
    { to: '/Security/lock-account', label: 'Lock Account' },
  ], },
]
