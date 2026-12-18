import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface CardWithBackgroundProps {
  backgroundImage: string; // URL of the background image
  title: string;
  description?: string; // Optional description
  children?: React.ReactNode; // Optional additional content (e.g., buttons)
}

export default function CardWithBackground({
  backgroundImage,
  title,
  description,
  children,
}: CardWithBackgroundProps) {
  return (
    <Card
      className="relative overflow-hidden rounded-lg shadow-lg"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay for better text readability (semi-transparent background) */}
      <div className="absolute inset-0 bg-black/40" /> {/* Adjust opacity as needed */}

      {/* Content layered on top */}
      <div className="relative z-10 p-6 text-white"> {/* Text color for contrast */}
        <CardHeader className="p-0">
          <CardTitle className="text-2xl font-bold">{title}</CardTitle>
        </CardHeader>
        {description && (
          <CardDescription className="mt-2 text-gray-200">
            {description}
          </CardDescription>
        )}
        {children && <CardContent className="mt-4 p-0">{children}</CardContent>}
      </div>
    </Card>
  );
}