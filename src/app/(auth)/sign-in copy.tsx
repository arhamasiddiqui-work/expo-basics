// import {
//   View,
//   Text,
//   TextInput,
//   Pressable,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
// } from "react-native";
// import { Link, useRouter, type Href } from "expo-router";
// import { useSignIn } from "@clerk/expo";
// import { useState } from "react";
// import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
// import { styled } from "nativewind";
// import { usePostHog } from "posthog-react-native";

// const SafeAreaView = styled(RNSafeAreaView);

// const SignIn = () => {
//   const { signIn, errors, fetchStatus } = useSignIn();
//   const router = useRouter();
//   const posthog = usePostHog();

//   const [emailAddress, setEmailAddress] = useState("");
//   const [password, setPassword] = useState("");
//   const [code, setCode] = useState("");

//   // Validation states
//   const [emailTouched, setEmailTouched] = useState(false);
//   const [passwordTouched, setPasswordTouched] = useState(false);

//   // Client-side validation
//   const emailValid =
//     emailAddress.length === 0 ||
//     /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress);
//   const passwordValid = password.length > 0;
//   const formValid =
//     emailAddress.length > 0 && password.length > 0 && emailValid;

//   const handleSubmit = async () => {
//     if (!formValid) return;

//     const { error } = await signIn.password({
//       emailAddress,
//       password,
//     });

//     if (error) {
//       console.error(JSON.stringify(error, null, 2));
//       posthog.capture("user_sign_in_failed", {
//         error_message: error.message,
//       });
//       return;
//     }

//     if (signIn.status === "complete") {
//       await signIn.finalize({
//         navigate: ({ session, decorateUrl }) => {
//           if (session?.currentTask) {
//             console.log(session?.currentTask);
//             return;
//           }

//           posthog.identify(emailAddress, {
//             $set: { email: emailAddress },
//             $set_once: { first_sign_in_date: new Date().toISOString() },
//           });
//           posthog.capture("user_signed_in", { email: emailAddress });

//           const url = decorateUrl("/(tabs)");
//           if (url.startsWith("http")) {
//             // Only use window.location on web platform
//             if (typeof window !== "undefined" && window.location) {
//               window.location.href = url;
//             } else {
//               // On native, just use router navigation
//               router.replace("/(tabs)" as Href);
//             }
//           } else {
//             router.replace(url as Href);
//           }
//         },
//       });
//     } else if (signIn.status === "needs_second_factor") {
//       // Handle MFA if needed (not implemented in this basic flow)
//       console.log("MFA required");
//     } else if (signIn.status === "needs_client_trust") {
//       // Send email code for client trust verification
//       const emailCodeFactor = signIn.supportedSecondFactors.find(
//         (factor) => factor.strategy === "email_code",
//       );

//       if (emailCodeFactor) {
//         await signIn.mfa.sendEmailCode();
//       }
//     } else {
//       console.error("Sign-in attempt not complete:", signIn);
//     }
//   };

//   const handleVerify = async () => {
//     await signIn.mfa.verifyEmailCode({ code });

//     if (signIn.status === "complete") {
//       await signIn.finalize({
//         navigate: ({ session, decorateUrl }) => {
//           if (session?.currentTask) {
//             console.log(session?.currentTask);
//             return;
//           }

//           // Track successful sign-in after verification
//           posthog.identify(emailAddress, {
//             $set: { email: emailAddress },
//             $set_once: { first_sign_in_date: new Date().toISOString() },
//           });
//           posthog.capture("user_signed_in", { email: emailAddress });

//           const url = decorateUrl("/(tabs)");
//           if (url.startsWith("http")) {
//             // Only use window.location on web platform
//             if (typeof window !== "undefined" && window.location) {
//               window.location.href = url;
//             } else {
//               // On native, just use router navigation
//               router.replace("/(tabs)" as Href);
//             }
//           } else {
//             router.replace(url as Href);
//           }
//         },
//       });
//     } else {
//       console.error("Sign-in attempt not complete:", signIn);
//     }
//   };

//   // Show verification screen if client trust is needed
//   if (signIn.status === "needs_client_trust") {
//     return (
//       <SafeAreaView className="flex-1 bg-amber-100/70">
//         <KeyboardAvoidingView
//           behavior={Platform.OS === "ios" ? "padding" : "height"}
//           className="flex-1"
//         >
//           <ScrollView
//             className="flex-1"
//             keyboardShouldPersistTaps="handled"
//             showsVerticalScrollIndicator={false}
//           >
//             <View className="px-5 pb-10 pt-8">
//               {/* Branding */}
//               <View className="mt-2 items-center">
//                 <View className="mb-7 flex-row items-center gap-3">
//                   <View className="relative size-14 items-center justify-center rounded-2xl bg-orange-500">
//                     <Text className="text-2xl font-sans-extrabold text-white">
//                       R
//                     </Text>
//                   </View>

//                   <View>
//                     <Text className="text-3xl font-sans-extrabold">
//                       Recurrly
//                     </Text>

//                     <Text className="-mt-1 text-xs font-sans-semibold uppercase tracking-[1px] text-neutral-600">
//                       SUBSCRIPTIONS
//                     </Text>
//                   </View>
//                 </View>

//                 <Text className="text-3xl font-sans-bold">
//                   Verify your identity
//                 </Text>

//                 <Text className="mt-2 max-w-80 text-center  font-sans-medium text-neutral-600">
//                   We sent a verification code to your email
//                 </Text>
//               </View>

//               {/* Verification Form */}
//               <View className="mt-8 rounded-3xl border border-black/20 bg-amber-100/30 p-5">
//                 <View className="gap-4">
//                   <View className="gap-2">
//                     <Text className="text-sm font-sans-semibold">
//                       Verification Code
//                     </Text>

//                     <TextInput
//                       className="rounded-2xl border border-black/20 bg-amber-50/40 px-4 py-4 text-base font-sans-medium"
//                       value={code}
//                       placeholder="Enter 6-digit code"
//                       placeholderTextColor="rgba(0,0,0,.4)"
//                       onChangeText={setCode}
//                       keyboardType="number-pad"
//                       autoComplete="one-time-code"
//                       maxLength={6}
//                     />

//                     {errors.fields.code && (
//                       <Text className="text-xs font-sans-medium text-red-600">
//                         {errors.fields.code.message}
//                       </Text>
//                     )}
//                   </View>

//                   <Pressable
//                     className={`mt-1 items-center rounded-2xl py-4 ${
//                       !code || fetchStatus === "fetching"
//                         ? "bg-orange-500/70"
//                         : "bg-orange-500"
//                     }`}
//                     onPress={handleVerify}
//                     disabled={!code || fetchStatus === "fetching"}
//                   >
//                     <Text className="text-base font-sans-bold text-white">
//                       {fetchStatus === "fetching"
//                         ? "Verifying..."
//                         : "Verify Email"}
//                     </Text>
//                   </Pressable>

//                   <Pressable
//                     className="items-center rounded-2xl border border-orange-300 bg-orange-100/30 py-3"
//                     onPress={() => signIn.mfa.sendEmailCode()}
//                     disabled={fetchStatus === "fetching"}
//                   >
//                     <Text className="text-sm font-sans-semibold text-orange-600">
//                       Resend Code
//                     </Text>
//                   </Pressable>

//                   <Pressable
//                     className="items-center rounded-2xl border border-orange-300 bg-orange-100/30 py-3"
//                     onPress={() => signIn.reset()}
//                     disabled={fetchStatus === "fetching"}
//                   >
//                     <Text className="text-sm font-sans-semibold text-orange-600">
//                       Start Over
//                     </Text>
//                   </Pressable>
//                 </View>
//               </View>
//             </View>
//           </ScrollView>
//         </KeyboardAvoidingView>
//       </SafeAreaView>
//     );
//   }

//   // Show main sign-in form
//   return (
//     <SafeAreaView className="flex-1 bg-amber-100/70">
//       <KeyboardAvoidingView
//         behavior={Platform.OS === "ios" ? "padding" : "height"}
//         className="flex-1"
//       >
//         <ScrollView
//           className="flex-1"
//           keyboardShouldPersistTaps="handled"
//           showsVerticalScrollIndicator={false}
//         >
//           <View className="px-5 pb-10 pt-8">
//             {/* Branding */}
//             <View className="mt-2 items-center">
//               <View className="mb-7 flex-row items-center gap-3">
//                 <View className="relative size-14 items-center justify-center rounded-2xl bg-orange-500">
//                   <Text className="text-2xl font-sans-extrabold text-white">
//                     R
//                   </Text>
//                 </View>

//                 <View>
//                   <Text className="text-3xl font-sans-extrabold">Recurrly</Text>

//                   <Text className="-mt-1 text-xs font-sans-semibold uppercase tracking-[1px] text-neutral-600">
//                     SUBSCRIPTIONS
//                   </Text>
//                 </View>
//               </View>

//               <Text className="text-3xl font-sans-bold">Welcome back</Text>

//               <Text className="mt-2 max-w-[320px] text-center text-base font-sans-medium text-neutral-600">
//                 Sign in to continue managing your subscriptions
//               </Text>
//             </View>

//             {/* Sign-In Form */}
//             <View className="mt-8 rounded-3xl border border-black/20 bg-amber-100/30 p-5">
//               <View className="gap-4">
//                 <View className="gap-2">
//                   <Text className="text-sm font-sans-semibold">
//                     Email Address
//                   </Text>

//                   <TextInput
//                     className={`rounded-2xl border border-black/20 bg-amber-50/40 px-4 py-4 text-base font-sans-medium ${
//                       emailTouched && !emailValid ? "border-red-500" : ""
//                     }`}
//                     autoCapitalize="none"
//                     value={emailAddress}
//                     placeholder="name@example.com"
//                     placeholderTextColor="rgba(0,0,0,.4)"
//                     onChangeText={setEmailAddress}
//                     onBlur={() => setEmailTouched(true)}
//                     keyboardType="email-address"
//                     autoComplete="email"
//                   />

//                   {emailTouched && !emailValid && (
//                     <Text className="text-xs font-sans-medium text-red-600">
//                       Please enter a valid email address!
//                     </Text>
//                   )}

//                   {errors.fields.identifier && (
//                     <Text className="text-xs font-sans-medium text-red-600">
//                       {errors.fields.identifier.message}
//                     </Text>
//                   )}
//                 </View>

//                 <View className="gap-2">
//                   <Text className="text-sm font-sans-semibold">Password</Text>

//                   <TextInput
//                     className={`rounded-2xl border-black/20 border  bg-amber-50/40 px-4 py-4 text-base font-sans-medium${
//                       passwordTouched && !passwordValid ? "border-red-500" : ""
//                     }`}
//                     value={password}
//                     placeholder="Enter your password"
//                     placeholderTextColor="rgba(0, 0, 0, 0.4)"
//                     secureTextEntry
//                     onChangeText={setPassword}
//                     onBlur={() => setPasswordTouched(true)}
//                     autoComplete="password"
//                   />

//                   {passwordTouched && !passwordValid && (
//                     <Text className="text-xs font-sans-medium text-red-600">
//                       Password is required!
//                     </Text>
//                   )}

//                   {errors.fields.password && (
//                     <Text className="text-xs font-sans-medium text-red-600">
//                       {errors.fields.password.message}
//                     </Text>
//                   )}
//                 </View>

//                 <Pressable
//                   className={`mt-1 items-center rounded-2xl py-4 ${
//                     !formValid || fetchStatus === "fetching"
//                       ? "bg-orange-500"
//                       : "bg-orange-600"
//                   }`}
//                   onPress={handleSubmit}
//                   disabled={!formValid || fetchStatus === "fetching"}
//                 >
//                   <Text className="text-base font-sans-bold text-white">
//                     {fetchStatus === "fetching" ? "Signing In..." : "Sign In"}
//                   </Text>
//                 </Pressable>
//               </View>
//             </View>

//             {/* Sign Up Link */}
//             <View className="mt-5 flex-row items-center justify-center gap-1">
//               <Text className="text-sm font-sans-medium text-neutral-600">
//                 Don't have an account?
//               </Text>

//               <Link href="/(auth)/sign-up" asChild>
//                 <Pressable>
//                   <Text className="text-sm font-sans-bold  text-orange-500">
//                     Create Account
//                   </Text>
//                 </Pressable>
//               </Link>
//             </View>
//           </View>
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// };

// export default SignIn;
