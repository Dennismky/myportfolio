import { useState, useRef } from "react";
import { Camera, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProfileImageUpload() {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="mb-8 flex justify-center">
      <div className="relative">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-muted border-4 border-accent shadow-xl flex items-center justify-center overflow-hidden">
          {profileImage ? (
            <img 
              src={profileImage} 
              alt="Profile" 
              className="w-full h-full object-cover"
              data-testid="img-profile"
            />
          ) : (
            <User className="w-12 h-12 md:w-16 md:h-16 text-muted-foreground" data-testid="icon-profile-placeholder" />
          )}
        </div>
        <Button
          onClick={triggerUpload}
          size="icon"
          className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-accent text-accent-foreground shadow-lg hover:opacity-90 transition-opacity no-print"
          data-testid="button-upload-profile"
        >
          <Camera className="w-4 h-4" />
        </Button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImageUpload}
          className="hidden"
          accept="image/*"
          data-testid="input-profile-upload"
        />
      </div>
    </div>
  );
}
