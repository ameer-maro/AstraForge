'use client';
import {useEffect, useState, type FormEvent} from 'react';
import {SpaceAvatar} from '@/components/space-avatar';
import {authClient} from '@/lib/auth/client';
import {useReveals} from '@/hooks/use-reveals';
import {scrollToHash} from '@/lib/scroll';

const field = 'w-full rounded-[4px] bg-white/[0.04] px-4 py-3.5 text-[1rem] text-white ring-1 ring-white/15 outline-none placeholder:text-regolith/40 focus:ring-earth';
export function Explorer() {
  const ref = useReveals<HTMLElement>();
  const {data: session, isPending, error: sessionError} = authClient.useSession();
  const [guest, setGuest] = useState(false);
  const [mode, setMode] = useState<'in'|'up'|'reset'>('in');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => {try {setGuest(localStorage.getItem('astraforge-guest') === 'true');} catch {}}, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMessage('');
    const data = new FormData(e.currentTarget);
    const email = String(data.get('email')), password = String(data.get('password'));
    try {
      const result = mode === 'up'
        ? await authClient.signUp.email({name: String(data.get('name')), email, password})
        : mode === 'reset'
        ? await authClient.requestPasswordReset({email, redirectTo: `${window.location.origin}/auth/reset-password`})
        : await authClient.signIn.email({email, password});
      if (result.error) setMessage(result.error.message || 'Unable to sign in. Please try again.');
      else if(mode === 'reset') setMessage('If an account exists for that email, a reset link will arrive shortly.');
      else {setGuest(false); try {localStorage.removeItem('astraforge-guest');} catch {} setMessage('Welcome, explorer.');}
    } catch (error) {
      const detail = error as {code?: string; message?: string; status?: number; statusCode?: number};
      if (detail.code === 'INVALID_EMAIL_OR_PASSWORD' || detail.status === 401 || detail.statusCode === 401 || /invalid.*(password|credentials)/i.test(detail.message || '')) setMessage('Invalid email or password. Please try again.');
      else setMessage('Unable to complete your request. Please check your connection and try again.');
    } finally {setBusy(false);}
  }
  const enterGuest = () => {setGuest(true); try {localStorage.setItem('astraforge-guest','true');} catch {} setMessage('Guest mode is ready. All exploration is open to you.'); scrollToHash('#solar-system');};
  return <section ref={ref} id="explorer" aria-labelledby="explorer-title" className="relative overflow-hidden bg-void px-4 pb-28 sm:px-6 md:px-[6vw] md:pb-40">
    <div aria-hidden="true" className="pointer-events-none absolute -bottom-[62vw] left-1/2 size-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_30%,rgba(111,182,255,0.35),rgba(111,182,255,0.05)_55%,transparent_70%)]"/>
    <div className="relative grid gap-12 border-t border-white/10 pt-20 md:grid-cols-2 md:gap-16 md:pt-28">
      <div data-reveal><p className="font-mono text-label text-earth uppercase">Explorer access</p><h2 id="explorer-title" className="mt-4 font-display text-display text-white">Stay curious.</h2><p className="mt-5 max-w-[28rem] text-body text-regolith/70">A universe of discovery is open to everyone. Sign in to your explorer account, or continue as a guest.</p><p className="mt-10 font-mono text-label text-regolith/50 uppercase">From our Solar System to the cosmic web</p></div>
      <div data-reveal>
        <SpaceAvatar/>
        {isPending ? <p role="status">Checking explorer session…</p> : session?.user ? <div className="space-y-6"><h3 className="font-display text-white">Welcome, {session.user.name}.</h3><p className="text-regolith/70">You’re signed in. Keep following your curiosity.</p><button disabled={busy} onClick={async()=>{setBusy(true);try{const result=await authClient.signOut();setMessage(result.error?.message || 'Signed out. You can keep exploring.');}catch{setMessage('Could not sign out. Please try again.');}finally{setBusy(false);}}} className="min-h-11 font-mono text-label text-earth uppercase">Sign out</button></div> : <>
          <div className="mb-6 flex gap-6 font-mono text-label uppercase">{(['in','up'] as const).map(m=><button key={m} onClick={()=>{setMode(m);setMessage('');}} aria-pressed={mode===m} className={`min-h-11 ${mode===m?'text-earth':'text-regolith/60'}`}>{m==='in'?'Sign in':'Create account'}</button>)}</div>
          {guest && <p className="mb-4 text-body text-earth">Exploring as a guest</p>}
          <form onSubmit={submit} className="space-y-3" aria-describedby="explorer-status">
            {mode==='up' && <label className="block"><span className="mb-1.5 block font-mono text-label uppercase">Name</span><input name="name" required autoComplete="name" className={field}/></label>}
            <label className="block"><span className="mb-1.5 block font-mono text-label uppercase">Email</span><input name="email" type="email" required autoComplete="email" placeholder="you@earth.com" className={field}/></label>
            {mode!=='reset' && <label className="block"><span className="mb-1.5 block font-mono text-label uppercase">Password</span><input name="password" type="password" required minLength={8} maxLength={128} autoComplete={mode==='up'?'new-password':'current-password'} className={field}/></label>}
            <button disabled={busy} className="mt-2 w-full rounded-[4px] bg-white px-5 py-4 font-mono text-label text-void uppercase transition-colors hover:bg-earth disabled:opacity-50">{busy?'Please wait…':mode==='up'?'Create account':mode==='reset'?'Send reset link':'Sign in'}</button>
          </form>
          <div className="mt-4 flex flex-wrap justify-between gap-3 font-mono text-label uppercase"><button disabled={busy} onClick={enterGuest} className="min-h-11 text-earth">Continue as guest →</button><button onClick={()=>{setMode('reset');setMessage('');}} className="min-h-11 text-regolith/60">Forgot password?</button></div>
        </>}
        <p id="explorer-status" role="status" className="mt-4 min-h-6 text-[0.8125rem] text-regolith/70">{message || (sessionError ? 'Session unavailable. You can continue as a guest or try signing in.' : '')}</p>
      </div>
    </div>
  </section>;
}
