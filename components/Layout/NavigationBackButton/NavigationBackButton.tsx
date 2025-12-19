import Button from "@/components/ui/Button";
import { useRouter } from "expo-router";

interface NavigationBackButtonProps {
  onPress?: () => void;
}

function NavigationBackButton({ onPress }: NavigationBackButtonProps) {
    const router = useRouter();
    
    const handlePress = () => {
      if (onPress) {
        onPress();
      } else {
        router.back();
      }
    };
    
    return (
      <Button
        size="sm"
        onPress={handlePress}   
        className="rounded-full p-0 w-10 h-10"
      >
          <Button.Icon name="chevron.left" size={32} />
      </Button>
    );
  }

export default NavigationBackButton