import { ForgeBuilder } from '@/components/forge-builder';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50">
      <div className="container mx-auto py-12">
        <ForgeBuilder />
      </div>
    </div>
  );
}
