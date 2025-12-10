
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from "@/components/ui/card"

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 space-y-10">
            <div className="text-center space-y-4 max-w-3xl">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                    Streamline Your Workflow with <span className="text-primary">Insight</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                    The professional platform for managing applications with ease and precision.
                </p>
            </div>

            <div className="flex gap-4">
                <Button asChild size="lg">
                    <Link to="/applications">Get Started</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                    <Link to="#">Learn More</Link>
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-12">
                <Card>
                    <CardContent className="pt-6">
                        <h3 className="font-semibold text-lg mb-2">Fast Integration</h3>
                        <p className="text-sm text-muted-foreground">Connect securely and start managing data in minutes.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <h3 className="font-semibold text-lg mb-2">Real-time Analytics</h3>
                        <p className="text-sm text-muted-foreground">Gain insights instantly with our powerful dashboard.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <h3 className="font-semibold text-lg mb-2">Secure & Reliable</h3>
                        <p className="text-sm text-muted-foreground">Enterprise-grade security for your data protection.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
