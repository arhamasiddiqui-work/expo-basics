import {Text} from 'react-native'
import {SafeAreaView as RNSafeAreaView} from "react-native-safe-area-context";
import { styled } from "nativewind";
const SafeAreaView = styled(RNSafeAreaView);

const Insights = () => {
    return (
        <SafeAreaView className="flex-1 bg-amber-100/70" style={{padding: 13}}>
            <Text>Insights</Text>
        </SafeAreaView>
    )
}
export default Insights