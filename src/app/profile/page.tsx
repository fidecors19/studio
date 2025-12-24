import { ProfileDetails } from "@/components/biciguate/profile-details";

export default function ProfilePage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold text-center mb-8 font-headline">
        Mi Perfil
      </h1>
      <ProfileDetails />
    </div>
  );
}
