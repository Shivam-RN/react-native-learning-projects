import NewsFeed from "@/components/news-feed";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <NewsFeed />
    </SafeAreaView>
  );
}
