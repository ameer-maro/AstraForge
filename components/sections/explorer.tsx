'use client';
import {useEffect, useState, type FormEvent} from 'react';
import {SpaceAvatar} from '@/components/space-avatar';
import {authClient} from '@/lib/auth/client';
import {scrollToHash} from '@/lib/scroll';

const field = 'w-full rounded-[4px] bg-white/[0.04] px-4 py-3.5 text-[1rem] text-white ring-1 ring-white/15 outline-none placeholder:text-regolith/40 focus:ring-earth';
export function Explorer({onGuest}: {onGuest?: () => void}) {
  const {data: session, isPending, error: sessionError} = authClient.useSession();
  const [guest, setGuest] = useState(false);
  const [mode, setMode] = useState<'in'|'up'>('in');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [accountMenuOpen, setAccountMenuOpen] = useState(true);
  const [editingAvatar, setEditingAvatar] = useState(false);
  useEffect(() => {try {setGuest(localStorage.getItem('astraforge-guest') === 'true');} catch {}}, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMessage('');
    const data = new FormData(e.currentTarget);
    const email = String(data.get('email')), password = String(data.get('password'));
    try {
      const result = mode === 'up'
        ? await authClient.signUp.email({name: String(data.get('name')), email, password})
        : await authClient.signIn.email({email, password});
      if (result.error) {
        const detail = result.error as {message?: string; code?: string; status?: number};
        setMessage(authErrorMessage(detail));
      }
      else {setGuest(false); try {localStorage.removeItem('astraforge-guest');} catch {} setMessage('Welcome, explorer.');}
    } catch (error) {
      setMessage(authErrorMessage(error));
    } finally {setBusy(false);}
  }
  const enterGuest = () => {setGuest(true); try {localStorage.setItem('astraforge-guest','true');} catch {} setMessage('Guest mode is ready. All exploration is open to you.'); onGuest?.(); scrollToHash('#solar-system');};
  return <section id="explorer" aria-label="Explorer account" className="relative overflow-hidden px-5 pb-6 sm:px-8">
    <div aria-hidden="true" className="pointer-events-none absolute -bottom-[62vw] left-1/2 size-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_30%,rgba(111,182,255,0.35),rgba(111,182,255,0.05)_55%,transparent_70%)]"/>
    <div className="relative grid gap-7 pt-6">
      {!session?.user && <div><h2 id="explorer-title" className="font-display text-2xl text-white">Stay curious.</h2><p className="mt-3 text-body text-regolith/70">Sign in to your explorer account, or choose an avatar and explore as a guest.</p></div>}
      <div>
        {!session?.user && <SpaceAvatar/>}
        {isPending ? <p role="status">Checking explorer session…</p> : session?.user ? <div className="space-y-4"><button type="button" aria-expanded={accountMenuOpen} onClick={()=>setAccountMenuOpen(value=>!value)} className="rounded-lg text-left focus:outline-none focus:ring-2 focus:ring-earth"><SpaceAvatar compact name={session.user.name}/></button>{accountMenuOpen && <div className="flex gap-4 border-t border-white/10 pt-4"><button type="button" onClick={()=>setEditingAvatar(value=>!value)} className="min-h-11 font-mono text-label text-earth uppercase">Edit avatar</button><button disabled={busy} onClick={async()=>{setBusy(true);try{const result=await authClient.signOut();setMessage(result.error?.message || 'Signed out. You can keep exploring.');}catch{setMessage('Could not sign out. Please try again.');}finally{setBusy(false);}}} className="min-h-11 font-mono text-label text-earth uppercase">Sign out</button></div>}{editingAvatar && <SpaceAvatar/>}</div> : <>
          <div className="mb-6 flex gap-6 font-mono text-label uppercase">{(['in','up'] as const).map(m=><button key={m} onClick={()=>{setMode(m);setMessage('');}} aria-pressed={mode===m} className={`min-h-11 ${mode===m?'text-earth':'text-regolith/60'}`}>{m==='in'?'Sign in':'Create account'}</button>)}</div>
          {guest && <p className="mb-4 text-body text-earth">Exploring as a guest</p>}
          <form onSubmit={submit} className="space-y-3" aria-describedby="explorer-status">
            {mode==='up' && <label className="block"><span className="mb-1.5 block font-mono text-label uppercase">Name</span><input name="name" required autoComplete="name" className={field}/></label>}
            <label className="block"><span className="mb-1.5 block font-mono text-label uppercase">Email</span><input name="email" type="email" required autoComplete="email" placeholder="you@earth.com" className={field}/></label>
            <label className="block"><span className="mb-1.5 block font-mono text-label uppercase">Password</span><input name="password" type="password" required minLength={8} maxLength={128} autoComplete={mode==='up'?'new-password':'current-password'} className={field}/></label>
            <button disabled={busy} className="mt-2 w-full rounded-[4px] bg-white px-5 py-4 font-mono text-label text-void uppercase transition-colors hover:bg-earth disabled:opacity-50">{busy?'Please wait…':mode==='up'?'Create account':'Sign in'}</button>
          </form>
          <div className="mt-4 flex flex-wrap justify-between gap-3 font-mono text-label uppercase"><button disabled={busy} onClick={enterGuest} className="min-h-11 text-earth">Continue as guest →</button></div>
        </>}
        <p id="explorer-status" role="status" className="mt-4 min-h-6 text-[0.8125rem] text-regolith/70">{message || (sessionError ? 'Session unavailable. You can continue as a guest or try signing in.' : '')}</p>
      </div>
    </div>
  </section>;
}

function authErrorMessage(error: unknown) {
  const detail = error as {code?: string; message?: string; status?: number; statusCode?: number};
  const code = detail?.code || '';
  const message = detail?.message || '';
  if (code === 'INVALID_EMAIL_OR_PASSWORD' || detail?.status === 401 || detail?.statusCode === 401 || /invalid.*(password|credentials)/i.test(message)) return 'That email and password did not match. Check them or create an account.';
  if (code === 'INVALID_ORIGIN' || /invalid origin/i.test(message)) return 'Sign-in is blocked by the authentication site settings. Please contact the site owner.';
  if (/already exists|already registered|user.*exists/i.test(message) || code === 'USER_ALREADY_EXISTS') return 'An account already uses this email. Choose Sign in instead.';
  if (/password/i.test(message) && /short|length|weak/i.test(message)) return 'Choose a stronger password with at least 8 characters.';
  if (/email/i.test(message) && /invalid/i.test(message)) return 'Enter a valid email address.';
  return message ? `Authentication error: ${message}` : 'Could not reach the sign-in service. Check your connection and try again.';
}
