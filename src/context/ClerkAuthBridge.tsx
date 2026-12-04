import React, { useMemo } from 'react';
import {
  ClerkProvider,
  useUser as useClerkUser,
  useAuth as useClerkAuth,
  useClerk,
  useSignIn as useClerkSignIn,
  useSignUp as useClerkSignUp,
} from '@clerk/clerk-react';
import { InnerAuthProvider, ClerkBridgeState } from './AuthContext.tsx';

interface ClerkAuthBridgeProps {
  publishableKey: string;
  children: React.ReactNode;
}

const ClerkAdapter: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const clerkUserData = useClerkUser();
  const clerkAuthData = useClerkAuth();
  const clerk = useClerk();
  const signInHook = useClerkSignIn();
  const signUpHook = useClerkSignUp();

  const clerkBridge: ClerkBridgeState = useMemo(
    () => ({
      isClerkActive: true,
      isClerkLoaded: Boolean(clerkUserData.isLoaded && clerkAuthData.isLoaded),
      isClerkSignedIn: Boolean(clerkAuthData.isSignedIn),
      clerkUser: clerkUserData.user,
      getToken: clerkAuthData.getToken,
      signOut: clerk?.signOut ? () => clerk.signOut() : null,
      signIn: signInHook?.signIn || null,
      setActiveSignIn: signInHook?.setActive || null,
      signUp: signUpHook?.signUp || null,
      setActiveSignUp: signUpHook?.setActive || null,
    }),
    [
      clerkUserData.isLoaded,
      clerkUserData.user,
      clerkAuthData.isLoaded,
      clerkAuthData.isSignedIn,
      clerkAuthData.getToken,
      clerk,
      signInHook?.signIn,
      signInHook?.setActive,
      signUpHook?.signUp,
      signUpHook?.setActive,
    ]
  );

  return <InnerAuthProvider clerkBridge={clerkBridge}>{children}</InnerAuthProvider>;
};

const ClerkAuthBridge: React.FC<ClerkAuthBridgeProps> = ({ publishableKey, children }) => {
  return (
    <ClerkProvider publishableKey={publishableKey} afterSignOutUrl="/">
      <ClerkAdapter>{children}</ClerkAdapter>
    </ClerkProvider>
  );
};

export default ClerkAuthBridge;
