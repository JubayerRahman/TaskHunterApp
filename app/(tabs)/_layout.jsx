import { Tabs } from 'expo-router'
import FontAwesome from '@expo/vector-icons/FontAwesome'

const ParentLayout = () => {
  return (
    <Tabs 
      screenOptions={{
        tabBarActiveTintColor: '#4CAF50', // Green theme
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
        }
      }}
    >
      {/* Dashboard Tab */}
      <Tabs.Screen 
        name='Home' 
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="dashboard" color={color} size={size} />
          ),
        }}
      />

      {/* Chores Management Tab */}
      <Tabs.Screen 
        name='chores' 
        options={{
          title: 'Chores',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="tasks" color={color} size={size} />
          ),
        }}
      />

      {/* Rewards Tab */}
      <Tabs.Screen 
        name='rewards' 
        options={{
          title: 'Rewards',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="gift" color={color} size={size} />
          ),
        }}
      />

      {/* Children Profiles Tab */}
      <Tabs.Screen 
        name='children' 
        options={{
          title: 'Children',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="child" color={color} size={size} />
          ),
        }}
      />

      {/* Parent Profile Tab */}
      <Tabs.Screen 
        name='Profile' 
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="user" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  )
}

export default ParentLayout