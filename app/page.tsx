import { FullResume } from '@/components/resume/FullResume';
import { dummyResumeData } from '@/lib/data';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-white py-8">
      <FullResume resume={dummyResumeData} />

      <div className="text-center mt-8 mb-4">
        <Link
          href="/"
          className="text-design-gray font-mono text-sm"
        >
          ⓒ {new Date().getFullYear()} ◆ {" "}
          <span className="text-design-black underline underline-offset-2">
            Naandalist
          </span>
        </Link>
      </div>
    </main>
  );
}
