// app/page.tsx
import WaitlistForm from "@/components/waitlistForm";
 
export default function ComingSoonPage() {
  return (
    <main className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-center p-4">
      <h1 className="text-5xl font-extrabold text-white mb-4">
        Something Big Is Coming
      </h1>
      <p className="text-lg text-slate-400 max-w-xl mb-8">
        Be the first to know when we launch. Join our waiting list and get early access.
      </p>
      
      <WaitlistForm />
    </main>
  );
}