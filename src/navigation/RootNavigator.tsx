import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack'

import { PlaceholderScreen } from '../components/PlaceholderScreen'
import { MainTabs } from './MainTabs'
import { RootStackParamList } from './types'

const Stack = createNativeStackNavigator<RootStackParamList>()

function LoginScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'login'>) {
  return (
    <PlaceholderScreen
      title="Log in"
      detail="Sign-in will connect to the existing Firebase account."
      actions={[
        { label: 'Create account', onPress: () => navigation.navigate('register') },
        { label: 'Reset password', onPress: () => navigation.navigate('resetPassword') },
        { label: 'Continue to the app', onPress: () => navigation.navigate('loggedTabNavigator') },
      ]}
    />
  )
}

function RegisterScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'register'>) {
  return (
    <PlaceholderScreen
      title="Create account"
      detail="Registration will go here."
      actions={[{ label: 'Back to log in', onPress: () => navigation.navigate('login') }]}
    />
  )
}

function ResetPasswordScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'resetPassword'>) {
  return (
    <PlaceholderScreen
      title="Password reset"
      detail="Password reset will go here."
      actions={[{ label: 'Back to log in', onPress: () => navigation.navigate('login') }]}
    />
  )
}

function ShowImageScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'showImage'>) {
  return (
    <PlaceholderScreen
      title="Image"
      detail="The full-size tree photo will go here."
      actions={[{ label: 'Back', onPress: () => navigation.goBack() }]}
    />
  )
}

function IdentifySpeciesScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'identifySpecies'>) {
  return (
    <PlaceholderScreen
      title="Species"
      detail="Species identification will go here."
      actions={[{ label: 'Back', onPress: () => navigation.goBack() }]}
    />
  )
}

function TutorialScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'tutorial'>) {
  return (
    <PlaceholderScreen
      title="Tutorial"
      detail="The intro tutorial will go here."
      actions={[{ label: 'Back', onPress: () => navigation.goBack() }]}
    />
  )
}

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerTintColor: '#22543D' }}>
        <Stack.Screen name="login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="register" component={RegisterScreen} options={{ title: 'Create Account' }} />
        <Stack.Screen name="resetPassword" component={ResetPasswordScreen} options={{ title: 'Password reset' }} />
        <Stack.Screen name="loggedTabNavigator" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="showImage" component={ShowImageScreen} options={{ headerShown: false }} />
        <Stack.Screen name="identifySpecies" component={IdentifySpeciesScreen} options={{ headerShown: false }} />
        <Stack.Screen name="tutorial" component={TutorialScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
