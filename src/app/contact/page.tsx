import ContactPage from './ContactPage';

export const metadata = {
    title: 'Contact | NBCFC',
    description:
        'Get in touch with New Beginnings Christian Family Church. Find location details, contact info, and ways to connect with our team.',
    openGraph: {
        title: 'Contact | NBCFC',
        description:
            'Get in touch with New Beginnings Christian Family Church. Find location details, contact info, and ways to connect with our team.',
        url: 'https://nbcfc.co.za/contact',
        siteName: 'NBCFC',
        type: 'website',
    },
};

export default function ContactPageRoute() {
    return <ContactPage />;
}
