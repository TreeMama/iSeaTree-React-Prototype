import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { Image, ImageSourcePropType } from 'react-native'

import { PlaceholderScreen } from '../components/PlaceholderScreen'
import { MainTabParamList, RootStackParamList } from './types'

const Tab = createBottomTabNavigator<MainTabParamList>()

const icons = {
  profile: require('../../assets/nav_profile_inactive.png') as ImageSourcePropType,
  profileActive: require('../../assets/nav_profile.png') as ImageSourcePropType,
  map: require('../../assets/nav_map_inactive.png') as ImageSourcePropType,
  mapActive: require('../../assets/nav_map.png') as ImageSourcePropType,
  addTree: require('../../assets/nav_addtree_inactive.png') as ImageSourcePropType,
  addTreeActive: require('../../assets/nav_addtree.png') as ImageSourcePropType,
  challenge: require('../../assets/nav_callenge_inactive.png') as ImageSourcePropType,
  challengeActive: require('../../assets/nav_callenge.png') as ImageSourcePropType,
  info: require('../../assets/nav_tree_inactive.png') as ImageSourcePropType,
  infoActive: require('../../assets/nav_tree.png') as ImageSourcePropType,
}

function TabIcon({
  focused,
  inactive,
  active,
}: {
  focused: boolean
  inactive: ImageSourcePropType
  active: ImageSourcePropType
}) {
  return <Image source={focused ? active : inactive} style={{ width: 24, height: 24 }} />
}

function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <PlaceholderScreen
      title="Profile"
      detail="Account and tree history will go here."
      actions={[{ label: 'Open image', onPress: () => navigation.navigate('showImage') }]}
    />
  )
}

function ExploreScreen() {
  return <PlaceholderScreen title="Explore" detail="The map will go here." />
}

function AddTreeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <PlaceholderScreen
      title="Add tree"
      detail="Camera, species, and i-Tree will go here."
      actions={[{ label: 'Identify species', onPress: () => navigation.navigate('identifySpecies') }]}
    />
  )
}

function ChallengeScreen() {
  return <PlaceholderScreen title="Challenge" detail="Challenges will go here." />
}

function InfoScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <PlaceholderScreen
      title="Info"
      detail="Tree info and help will go here."
      actions={[{ label: 'Open tutorial', onPress: () => navigation.navigate('tutorial') }]}
    />
  )
}

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerTintColor: '#22543D',
        tabBarActiveTintColor: '#22543D',
        tabBarInactiveTintColor: '#4A5568',
      }}
    >
      <Tab.Screen
        name="profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} inactive={icons.profile} active={icons.profileActive} />
          ),
        }}
      />
      <Tab.Screen
        name="mapScreen"
        component={ExploreScreen}
        options={{
          title: 'Explore',
          tabBarLabel: 'Explore',
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} inactive={icons.map} active={icons.mapActive} />,
        }}
      />
      <Tab.Screen
        name="addTree"
        component={AddTreeScreen}
        options={{
          title: 'Add tree',
          tabBarLabel: 'Add tree',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} inactive={icons.addTree} active={icons.addTreeActive} />
          ),
        }}
      />
      <Tab.Screen
        name="challengeScreen"
        component={ChallengeScreen}
        options={{
          title: 'Challenge',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} inactive={icons.challenge} active={icons.challengeActive} />
          ),
        }}
      />
      <Tab.Screen
        name="infoScreen"
        component={InfoScreen}
        options={{
          title: 'Info',
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} inactive={icons.info} active={icons.infoActive} />,
        }}
      />
    </Tab.Navigator>
  )
}
