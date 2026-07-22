import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Link, useRouter, type Href } from "expo-router";
import { useSignIn } from "@clerk/expo";
import { useState } from "react";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";
import { usePostHog } from "posthog-react-native";

const SafeAreaView = styled(RNSafeAreaView);

const SignIn = () => {
  const { signIn, errors, fetchStatus } = useSignIn();
  const router = useRouter();
  const posthog = usePostHog();

  const [emailAddress, setEmailAddress] = useState("");
  const [code, setCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);

  // Validation states
  const [emailTouched, setEmailTouched] = useState(false);

  // Client-side validation
  const emailValid =
    emailAddress.length === 0 ||
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress);

  const formValid = emailAddress.length > 0 && emailValid;

  const handleSubmit = async () => {
    if (!formValid) return;

    try {
      const { error } = await signIn.create({
        identifier: emailAddress,
        strategy: "email_code",
      });

      if (error) {
        console.error(JSON.stringify(error, null, 2));

        posthog.capture("user_sign_in_failed", {
          error_message: error.message,
        });

        return;
      }

      console.log("Sign in status:", signIn.status);

      if (signIn.status === "needs_first_factor") {
        const { error: codeError } = await signIn.emailCode.sendCode();

        if (codeError) {
          console.error(JSON.stringify(codeError, null, 2));

          posthog.capture("email_code_send_failed", {
            error_message: codeError.message,
          });

          return;
        }

        console.log("Email code sent");
        setCodeSent(true);
        return;
      }

      if (signIn.status === "complete") {
        await completeSignIn();
      }
    } catch (err: any) {
      console.error("Submit error:", err);

      posthog.capture("user_sign_in_failed", {
        error_message: err.message,
      });
    }
  };

  const handleVerify = async () => {
    try {
      const { error } = await signIn.emailCode.verifyCode({
        code,
      });

      if (error) {
        console.error(JSON.stringify(error, null, 2));

        posthog.capture("email_code_verify_failed", {
          error_message: error.message,
        });

        return;
      }

      console.log("Verification status:", signIn.status);

      if (signIn.status === "complete") {
        await completeSignIn();
      }
    } catch (err: any) {
      console.error("Verify error:", err);

      posthog.capture("email_code_verify_failed", {
        error_message: err.message,
      });
    }
  };

  const completeSignIn = async () => {
    await signIn.finalize({
      navigate: ({ decorateUrl }) => {
        posthog.identify(emailAddress, {
          $set: {
            email: emailAddress,
          },
          $set_once: {
            first_sign_in_date: new Date().toISOString(),
          },
        });

        posthog.capture("user_signed_in", {
          email: emailAddress,
        });

        const url = decorateUrl("/(tabs)");

        if (url.startsWith("http")) {
          if (typeof window !== "undefined" && window.location) {
            window.location.href = url;
          } else {
            router.replace("/(tabs)" as Href);
          }
        } else {
          router.replace(url as Href);
        }
      },
    });
  };

  // Show verification screen if client trust is needed
  if (codeSent) {
    return (
      <SafeAreaView className="flex-1 bg-amber-100/70">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1 "
        >
          <ScrollView
            className="flex-1"
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View className=" grow px-5 pb-10 pt-8">
              {/* Branding */}
              <View className="mt-2 items-center">
                <View className=" mb-7 flex-row items-center gap-3">
                  <View className="relative size-14 items-center justify-center rounded-2xl bg-orange-500">
                    <Text className="text-2xl font-sans-extrabold ">R</Text>
                  </View>
                  <View>
                    <Text className="text-3xl font-sans-extrabold">
                      Recurrly
                    </Text>
                    <Text className="-mt-1 text-xs font-sans-semibold uppercase tracking-[1px] text-neutral-600">
                      SUBSCRIPTIONS
                    </Text>
                  </View>
                </View>
                <Text className=" text-3xl font-sans-bold">
                  Verify your identity
                </Text>
                <Text className=" mt-2 max-w-[320px] text-center text-base font-sans-medium">
                  We sent a verification code to &nbsp;
                  <Text className="text-orange-700">{emailAddress}</Text>
                </Text>
              </View>

              {/* Verification Form */}
              <View className="mt-8 rounded-3xl border border-black/20 bg-amber-100/30  p-5">
                <View className="gap-4">
                  <View className="gap-2">
                    <Text className="text-sm font-sans-semibold">
                      Verification Code
                    </Text>
                    <TextInput
                      className=" rounded-2xl border border-black/20 px-4 py-4 text-base font-sans-medium"
                      value={code}
                      placeholder="Enter 6-digit code"
                      placeholderTextColor="rgba(0, 0, 0, 0.4)"
                      onChangeText={setCode}
                      keyboardType="number-pad"
                      autoComplete="one-time-code"
                      maxLength={6}
                    />
                    {errors.fields.code && (
                      <Text className="text-xs font-sans-medium text-red-500">
                        {errors.fields.code.message}
                      </Text>
                    )}
                  </View>

                  <Pressable
                    className={`mt-1 items-center rounded-2xl py-4 ${
                      !code || fetchStatus === "fetching"
                        ? "bg-orange-500/70"
                        : "bg-orange-600"
                    }`}
                    onPress={handleVerify}
                    disabled={!code || fetchStatus === "fetching"}
                  >
                    <Text className="text-base font-sans-bold text-white">
                      {fetchStatus === "fetching" ? "Verifying..." : "Verify"}
                    </Text>
                  </Pressable>
                  <Pressable
                    className="items-center rounded-2xl border border-red-400 p-3 bg-red-300/40"
                    onPress={() => signIn.emailCode.sendCode()}
                    disabled={fetchStatus === "fetching"}
                  >
                    <Text className="text-sm font-sans-semibold text-red-800/60">
                      Resend Code
                    </Text>
                  </Pressable>

                  <Pressable
                    className="items-center rounded-2xl border border-black/20 p-3 bg-black  "
                    onPress={() => signIn.reset()}
                    disabled={fetchStatus === "fetching"}
                  >
                    <Text className="text-sm text-white font-sans-semibold">
                      Go Back 👈
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  // Main sign-in form
  return (
    <SafeAreaView className="flex-1 bg-amber-100/70">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 bg-background"
      >
        <ScrollView
          className="flex-1"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className=" px-5 pb-10 pt-8">
            {/* Branding */}
            <View className="mt-2 items-center">
              <View className="mb-7 flex-row items-center gap-3">
                <View className="relative size-14 items-center justify-center rounded-2xl bg-orange-500">
                  <Text className="text-2xl font-sans-extrabold text-white">
                    R
                  </Text>
                </View>
                <View>
                  <Text className="text-3xl font-sans-extrabold ">
                    Recurrly
                  </Text>
                  <Text className="-mt-1 text-xs font-sans-semibold uppercase tracking-[1px] text-neutral-900">
                    SUBSCRIPTIONS
                  </Text>
                </View>
              </View>

              <Text className="text-3xl font-sans-bold ">
                Create an account
              </Text>

              <Text className="mt-2 max-w-[320px] text-center text-base font-sans-medium text-neutral-600">
                Start tracking your subscriptions and never miss a payment
              </Text>
            </View>

            {/* Sign-In Form */}
            <View className="mt-8 rounded-3xl border-black/20 border bg-amber-100/30 p-5">
              <View className="gap-4">
                <View className="gap-2">
                  <Text className="text-sm font-sans-semibold ">
                    Email Address
                  </Text>

                  <TextInput
                    className={`rounded-2xl border-black/20 border bg-amber-50/40 px-4 py-4 text-base font-sans-medium  ${
                      emailTouched && !emailValid ? "border-red-500" : ""
                    }`}
                    autoCapitalize="none"
                    value={emailAddress}
                    placeholder="name@example.com"
                    placeholderTextColor="rgba(0, 0, 0, 0.4)"
                    onChangeText={setEmailAddress}
                    onBlur={() => setEmailTouched(true)}
                    keyboardType="email-address"
                    autoComplete="email"
                  />

                  {emailTouched && !emailValid && (
                    <Text className="text-xs font-sans-medium text-red-600">
                      Please enter a valid email address!
                    </Text>
                  )}

                  {errors.fields.identifier && (
                    <Text className="text-xs font-sans-medium text-red-600">
                      {errors.fields.identifier.message}
                    </Text>
                  )}
                </View>

                <Pressable
                  className={`mt-1 items-center rounded-2xl py-4 ${
                    !formValid || fetchStatus === "fetching"
                      ? "bg-orange-500"
                      : "bg-orange-600"
                  }`}
                  onPress={handleSubmit}
                  disabled={!formValid || fetchStatus === "fetching"}
                >
                  <Text className="text-base font-sans-bold text-white ">
                    {fetchStatus === "fetching"
                      ? "Sending Code..."
                      : "Continue"}
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* Sign-Up Link */}
            <View className="mt-5 flex-row items-center justify-center gap-1">
              <Text className="text-sm font-sans-medium text-neutral-600">
                Already have an account?
              </Text>

              <Link href="/(auth)/sign-in" asChild>
                <Pressable>
                  <Text className="text-sm font-sans-bold text-accent">
                    Sign In
                  </Text>
                </Pressable>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
export default SignIn;
