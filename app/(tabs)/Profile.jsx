import { View, Text, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons, MaterialIcons } from '@expo/vector-icons'

// Import JSON data
import usersData from '../../assets/data/users.json'
import choresData from '../../assets/data/chores.json'

const Profile = () => {
  const [notifications, setNotifications] = useState(true)
  const [emailUpdates, setEmailUpdates] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  // Manually set Swapna as current user
  const currentUser = {
    id: 1,
    name: "Swapna",
    email: "swapna@family.com",
    role: "parent",
    phone: "+1 (555) 123-4567",
    joinDate: "2023-05-15",
    avatar: "S"
  }
  
  // Calculate user stats
  const userStats = {
    totalChildren: usersData.users.filter(user => user.role === 'child' && user.parentId === currentUser?.id).length,
    activeChores: choresData.chores.filter(chore => chore.status === 'available').length,
    pendingApprovals: choresData.chores.filter(chore => chore.status === 'claimed').length,
    completedThisWeek: choresData.chores.filter(chore => 
      chore.status === 'completed' && 
      chore.claimedBy && 
      new Date(chore.dueDate) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    ).length
  }

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => console.log("User logged out")
        }
      ]
    )
  }

  const menuItems = [
    {
      icon: 'notifications',
      title: 'Push Notifications',
      description: 'Receive alerts for new activities',
      type: 'toggle',
      value: notifications,
      onValueChange: setNotifications,
      color: '#4CAF50'
    },
    {
      icon: 'mail',
      title: 'Email Updates',
      description: 'Get weekly summary emails',
      type: 'toggle',
      value: emailUpdates,
      onValueChange: setEmailUpdates,
      color: '#2196F3'
    },
    {
      icon: 'moon',
      title: 'Dark Mode',
      description: 'Switch to dark theme',
      type: 'toggle',
      value: darkMode,
      onValueChange: setDarkMode,
      color: '#9C27B0'
    },
    {
      icon: 'shield-checkmark',
      title: 'Privacy & Security',
      description: 'Manage your privacy settings',
      type: 'navigation',
      color: '#FF9800'
    },
    {
      icon: 'help-circle',
      title: 'Help & Support',
      description: 'Get help and contact support',
      type: 'navigation',
      color: '#607D8B'
    },
    {
      icon: 'information-circle',
      title: 'About FamilyPoints',
      description: 'App version and information',
      type: 'navigation',
      color: '#795548'
    }
  ]

  const quickActions = [
    {
      icon: 'person-add',
      title: 'Add Family Member',
      color: '#4CAF50'
    },
    {
      icon: 'settings',
      title: 'Family Settings',
      color: '#2196F3'
    },
    {
      icon: 'download',
      title: 'Export Data',
      color: '#FF9800'
    },
    {
      icon: 'star',
      title: 'Rate App',
      color: '#9C27B0'
    }
  ]

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={{ padding: 20 }}>
          <View style={{ alignItems: 'center', marginBottom: 20 }}>
            <View style={{ 
              width: 100, 
              height: 100, 
              borderRadius: 50, 
              backgroundColor: '#E3F2FD', 
              justifyContent: 'center', 
              alignItems: 'center',
              marginBottom: 16,
              borderWidth: 4,
              borderColor: '#2196F3'
            }}>
              <Text style={{ fontSize: 36, fontWeight: 'bold', color: '#2196F3' }}>
                {currentUser?.avatar}
              </Text>
            </View>
            
            <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 4 }}>
              {currentUser?.name}
            </Text>
            <Text style={{ fontSize: 16, color: '#666', marginBottom: 8 }}>
              {currentUser?.email}
            </Text>
            <View style={{ 
              paddingHorizontal: 16, 
              paddingVertical: 6, 
              borderRadius: 20,
              backgroundColor: currentUser?.role === 'parent' ? '#E8F5E8' : '#E3F2FD'
            }}>
              <Text style={{ 
                fontSize: 14, 
                fontWeight: '600', 
                color: currentUser?.role === 'parent' ? '#4CAF50' : '#2196F3',
                textTransform: 'capitalize'
              }}>
                {currentUser?.role}
              </Text>
            </View>
          </View>

          {/* Family Info */}
          <View style={{ 
            backgroundColor: 'white', 
            padding: 16, 
            borderRadius: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
            marginBottom: 20
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <Ionicons name="people" size={20} color="#2196F3" style={{ marginRight: 8 }} />
              <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' }}>
                {usersData?.family?.name}
              </Text>
            </View>
            
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' }}>
                  {usersData?.family?.members}
                </Text>
                <Text style={{ fontSize: 12, color: '#666' }}>Members</Text>
              </View>
              
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' }}>
                  {userStats.totalChildren}
                </Text>
                <Text style={{ fontSize: 12, color: '#666' }}>Children</Text>
              </View>
              
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 14, color: '#666' }}>
                  Since {new Date(usersData?.family?.createdAt).getFullYear()}
                </Text>
                <Text style={{ fontSize: 12, color: '#666' }}>Family Created</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 16 }}>
            Quick Overview
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            <View style={{ 
              flex: 1,
              minWidth: '48%',
              backgroundColor: 'white', 
              padding: 16, 
              borderRadius: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <Ionicons name="list" size={20} color="#4CAF50" style={{ marginRight: 8 }} />
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#666' }}>Active Chores</Text>
              </View>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1A1A1A' }}>
                {userStats.activeChores}
              </Text>
            </View>
            
            <View style={{ 
              flex: 1,
              minWidth: '48%',
              backgroundColor: 'white', 
              padding: 16, 
              borderRadius: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <Ionicons name="time" size={20} color="#FF9800" style={{ marginRight: 8 }} />
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#666' }}>Pending</Text>
              </View>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1A1A1A' }}>
                {userStats.pendingApprovals}
              </Text>
            </View>
            
            <View style={{ 
              flex: 1,
              minWidth: '48%',
              backgroundColor: 'white', 
              padding: 16, 
              borderRadius: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <Ionicons name="trophy" size={20} color="#2196F3" style={{ marginRight: 8 }} />
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#666' }}>This Week</Text>
              </View>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1A1A1A' }}>
                {userStats.completedThisWeek}
              </Text>
            </View>
            
            <View style={{ 
              flex: 1,
              minWidth: '48%',
              backgroundColor: 'white', 
              padding: 16, 
              borderRadius: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <Ionicons name="calendar" size={20} color="#9C27B0" style={{ marginRight: 8 }} />
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#666' }}>Member Since</Text>
              </View>
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' }}>
                {new Date(currentUser?.joinDate || '').toLocaleDateString('en-US', { 
                  month: 'short', 
                  year: 'numeric' 
                })}
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 16 }}>
            Quick Actions
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={{
                  flex: 1,
                  minWidth: '48%',
                  backgroundColor: 'white',
                  padding: 16,
                  borderRadius: 16,
                  alignItems: 'center',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 2,
                }}
              >
                <View style={{ 
                  width: 40, 
                  height: 40, 
                  borderRadius: 20, 
                  backgroundColor: action.color + '20',
                  justifyContent: 'center', 
                  alignItems: 'center',
                  marginBottom: 8
                }}>
                  <Ionicons name={action.icon} size={20} color={action.color} />
                </View>
                <Text style={{ 
                  fontSize: 14, 
                  fontWeight: '600', 
                  color: '#1A1A1A',
                  textAlign: 'center'
                }}>
                  {action.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Settings Section */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 16 }}>
            Settings
          </Text>
          <View style={{ 
            backgroundColor: 'white', 
            borderRadius: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
            overflow: 'hidden'
          }}>
            {menuItems.map((item, index) => (
              <View key={index}>
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 16,
                    backgroundColor: 'white'
                  }}
                  onPress={item.type === 'navigation' ? () => {} : undefined}
                >
                  <View style={{ 
                    width: 40, 
                    height: 40, 
                    borderRadius: 20, 
                    backgroundColor: item.color + '20',
                    justifyContent: 'center', 
                    alignItems: 'center',
                    marginRight: 12
                  }}>
                    <Ionicons name={item.icon} size={20} color={item.color} />
                  </View>
                  
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: '#1A1A1A' }}>
                      {item.title}
                    </Text>
                    <Text style={{ fontSize: 14, color: '#666', marginTop: 2 }}>
                      {item.description}
                    </Text>
                  </View>
                  
                  {item.type === 'toggle' && (
                    <Switch
                      value={item.value}
                      onValueChange={item.onValueChange}
                      trackColor={{ false: '#f0f0f0', true: item.color + '80' }}
                      thumbColor={item.value ? item.color : '#f4f3f4'}
                    />
                  )}
                  
                  {item.type === 'navigation' && (
                    <Ionicons name="chevron-forward" size={20} color="#666" />
                  )}
                </TouchableOpacity>
                
                {index < menuItems.length - 1 && (
                  <View style={{ height: 1, backgroundColor: '#F0F0F0', marginLeft: 68 }} />
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Logout Button */}
        <View style={{ paddingHorizontal: 20, marginBottom: 30 }}>
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#FF6B6B',
              padding: 16,
              borderRadius: 12,
              gap: 8
            }}
            onPress={handleLogout}
          >
            <Ionicons name="log-out" size={20} color="white" />
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>

        {/* App Version & Developer Credit */}
        <View style={{ alignItems: 'center', paddingBottom: 20 }}>
          <Text style={{ fontSize: 14, color: '#999' }}>
            FamilyPoints v1.0.0
          </Text>
          <Text style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
            Developed by Jobayer Rahman Ohee
          </Text>
          <Text style={{ fontSize: 12, color: '#999', marginTop: 2 }}>
            Made with ❤️ for families
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Profile