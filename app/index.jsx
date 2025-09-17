import { useState } from "react";
import { View } from "react-native";
import {
	Gesture,
	GestureDetector,
	GestureHandlerRootView,
} from "react-native-gesture-handler";

export const OuterTester = ({}) => {
	const [bugInfo, setBugInfo] = useState(["a", "b", "c"]);

	const testBug = (bugInfo, name) => {
		const s0 = bugInfo;
		const before = s0[0] === s0[1];
		const s1 = s0.with(0, "foobar");
		const after = s1[0] === s1[1];
		console.log(name, before, after);
	};

	const singleTap = Gesture.Tap()
		.maxDuration(250)
		.numberOfTaps(1)
		.onStart((e) => {
			// Here, we're referencing bugInfo but literally doing nothing to it.
			// removing this line somehow makes the bug no longer occur.
			bugInfo;
		});

	// prints "BeforeTimeout false false". This indicates that the bug is NOT occuring
	testBug(bugInfo, "BeforeTimeout");
	setTimeout(() => {
		// prints "BeforeTimeout false true". The "true" indicates that the bug IS occurring
		testBug(bugInfo, "After Timeout");
	}, 1);

	return (
		<View
			style={{ width: "100%", height: "100%", backgroundColor: "white" }}>
			<GestureHandlerRootView>
				<GestureDetector gesture={singleTap}>
					<View />
				</GestureDetector>
			</GestureHandlerRootView>
		</View>
	);
};

export default OuterTester;
