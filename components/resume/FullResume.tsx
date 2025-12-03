import { ResumeData } from '@/lib/types';
import { Education } from './Education';
import { Header } from './Header';
import { Skills } from './Skills';
import { Summary } from './Summary';
import { WorkExperience } from './WorkExperience';

export const FullResume = ({
    resume,
    profilePicture,
}: {
    resume: ResumeData;
    profilePicture?: string;
}) => {
    return (
        <section
            className="mx-auto w-full max-w-2xl space-y-8 print:space-y-4 px-4"
            aria-label="Resume Content"
        >
            <Header header={resume.header} picture={profilePicture} />

            <div className="flex flex-col gap-6">
                <Summary summary={resume.summary} />

                <WorkExperience work={resume.workExperience} />

                <Education educations={resume.education} />

                <Skills skills={resume.header.skills} />
            </div>
        </section>
    );
};
