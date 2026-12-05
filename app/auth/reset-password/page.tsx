'use client';
import {useState, type FormEvent} from 'react';
import {authClient} from '@/lib/auth/client';
export default function ResetPassword() {
  const [message,setMessage]=useState(''), [busy,setBusy]=useState(false), [done,setDone]=useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true);
    const token=new URLSearchParams(window.location.search).get('token');
    if(!token){setMessage('This reset link is missing or expired. Request a new one.');setBusy(false);return;}
    try {
      const {error}=await authClient.resetPassword({token,newPassword:String(new FormData(e.currentTarget).get('password'))});
      setMessage(error?.message || 'Password updated. You can now sign in.');setDone(!error);
    }catch{setMessage('Unable to reset password. Please try again.');}finally{setBusy(false);}
  }
  return <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 px-6"><h1 className="font-display text-2xl text-white">Reset password</h1>{!done&&<form onSubmit={submit} className="space-y-4"><label className="block">New password<input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={128} className="mt-2 w-full rounded bg-void-2 p-4 ring-1 ring-white/20"/></label><button disabled={busy} className="w-full rounded bg-white p-4 font-mono text-label text-void uppercase">{busy?'Updating…':'Update password'}</button></form>}<p role="status">{message}</p><a className="text-earth" href="/#explorer">Back to sign in →</a></main>;
}
