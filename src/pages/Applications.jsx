import ContactForm from '../components/ContactForm';

export default function Applications() {
    return (
        <div className="flex justify-center items-start min-h-screen pt-10">
            <div className="w-full max-w-lg space-y-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight">Submit Application</h2>
                    <p className="text-muted-foreground mt-2">Fill out the form below to get in touch with our team.</p>
                </div>
                <ContactForm />
            </div>
        </div>
    );
}
