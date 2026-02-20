import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { View } from "react-native";

export default function App() {
    return (
        <View className="flex-1 items-center justify-center bg-white px-8">
            <View className="flex flex-col items-center gap-4">
                <Text className="text-primary text-2xl font-bold">
                    Profound
                </Text>
                <Button>
                    <Text>Click Me</Text>
                </Button>
            </View>
        </View>
    );
}
