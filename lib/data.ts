import { ResumeData } from './types';

export const dummyResumeData: ResumeData = {
    header: {
        name: 'Jane Doe',
        shortAbout: 'Senior Software Engineer',
        location: 'San Francisco, CA',
        contacts: {
            email: 'jane.doe@example.com',
            website: 'janedoe.com',
            github: 'janedoe',
            linkedin: 'janedoe',
            twitter: 'janedoe',
            phone: '+1 (555) 123-4567',
        },
        skills: [
            'React',
            'TypeScript',
            'Next.js',
            'Node.js',
            'Tailwind CSS',
            'GraphQL',
            'AWS',
            'Docker',
        ],
    },
    summary:
        'Experienced Software Engineer with a passion for building scalable web applications. Proven track record of delivering high-quality code and leading engineering teams. Strong background in frontend development and modern web technologies.',
    workExperience: [
        {
            company: 'Tech Corp',
            link: 'https://techcorp.com',
            location: 'San Francisco, CA',
            contract: 'Full-time',
            title: 'Senior Software Engineer',
            start: '2020-01-01',
            end: null,
            description:
                'Led the development of the core product using React and Node.js. Mentored junior engineers and improved code quality standards. Implemented CI/CD pipelines and automated testing strategies.',
        },
        {
            company: 'Startup Inc',
            link: 'https://startupinc.com',
            location: 'Remote',
            contract: 'Full-time',
            title: 'Software Engineer',
            start: '2018-06-01',
            end: '2019-12-31',
            description:
                'Developed and maintained multiple client-facing applications. Collaborated with product managers and designers to define requirements and deliver features. Optimized application performance and reduced load times by 40%.',
        },
    ],
    education: [
        {
            school: 'University of Technology',
            degree: 'Bachelor of Science in Computer Science',
            start: '2014',
            end: '2018',
        },
    ],
};
