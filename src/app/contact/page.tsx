import ContactPage from './ContactPage';

export const metadata = {
    title: 'Contact Us | New Beginnings Christian Family Church',
    description:
        'Get in touch with New Beginnings Christian Family Church. Find location details, contact info, and ways to connect with our team.',
    openGraph: {
        title: 'Contact Us | New Beginnings Christian Family Church',
        description:
            'Get in touch with New Beginnings Christian Family Church. Find location details, contact info, and ways to connect with our team.',
        url: 'https://nbcfc.co.za/contact',
        siteName: 'NBCFC',
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto:good,c_fill,g_auto,w_1200,h_630/v1780314870/IMG_1998_sgpjbb.jpg',
                width: 1200,
                height: 630,
                alt: 'Contact NBCFC',
            },
        ],
    },
};

export default function ContactPageRoute() {
    return <ContactPage />;
}
