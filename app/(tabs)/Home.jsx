import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons, FontAwesome } from '@expo/vector-icons'

// Import JSON data - only what we need
import usersData from '../../assets/data/users.json'
import choresData from '../../assets/data/chores.json'

const Home = () => {
  // Get current user data
  const currentUser = usersData.users.find(user => user.id === usersData.currentUserId)
  
  // Get children for current parent from users data
  const children = usersData.users
    .filter(user => user.role === 'child' && user.parentId === currentUser?.id)
    .map(child => ({
      id: child.id,
      name: child.name,
      points: child.points,
      avatar: child.name.charAt(0)
    }))

  // Get pending approvals from chores data (claimed chores waiting for approval)
  const pendingApprovals = choresData.chores
    .filter(chore => chore.status === 'claimed')
    .map(chore => ({
      id: chore.id,
      child: chore.claimedBy,
      chore: chore.title,
      points: chore.points
    }))

  // Get recent activity from chores data (latest 2 completed chores)
  const recentActivity = choresData.chores
    .filter(chore => chore.status === 'completed')
    .slice(0, 2) // Get latest 2
    .map((chore, index) => ({
      id: chore.id,
      child: chore.claimedBy,
      action: `Completed: ${chore.title}`,
      points: chore.points,
      time: index === 0 ? '2 hours ago' : '5 hours ago', // You can calculate this properly
      type: 'completed'
    }))

  // Calculate quick stats dynamically from our data
  const quickStats = {
    totalChildren: children.length,
    pendingApprovals: pendingApprovals.length,
    completedChores: choresData.chores.filter(chore => chore.status === 'completed').length,
    availableChores: choresData.chores.filter(chore => chore.status === 'available').length
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={{ padding: 20, paddingBottom: 10 }}>
          <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 4 }}>
            Good Morning, {currentUser?.name}! 👋
          </Text>
          <Text style={{ fontSize: 16, color: '#666' }}>
            Here's your family overview
          </Text>
        </View>

        {/* Quick Stats */}
        <View style={{ flexDirection: 'row', padding: 20, paddingTop: 10, gap: 12 }}>
          <View style={{ 
            flex: 1, 
            padding: 16, 
            borderRadius: 16, 
            alignItems: 'center', 
            backgroundColor: '#E8F5E8',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
          }}>
            <Ionicons name="people" size={24} color="#4CAF50" />
            <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginVertical: 4 }}>
              {quickStats.totalChildren}
            </Text>
            <Text style={{ fontSize: 12, color: '#666', fontWeight: '500' }}>
              Children
            </Text>
          </View>
          
          <View style={{ 
            flex: 1, 
            padding: 16, 
            borderRadius: 16, 
            alignItems: 'center', 
            backgroundColor: '#E3F2FD',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
          }}>
            <FontAwesome name="hourglass-half" size={24} color="#2196F3" />
            <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginVertical: 4 }}>
              {quickStats.pendingApprovals}
            </Text>
            <Text style={{ fontSize: 12, color: '#666', fontWeight: '500' }}>
              Pending
            </Text>
          </View>
          
          <View style={{ 
            flex: 1, 
            padding: 16, 
            borderRadius: 16, 
            alignItems: 'center', 
            backgroundColor: '#E8F5E8',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
          }}>
            <Ionicons name="trophy" size={24} color="#4CAF50" />
            <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginVertical: 4 }}>
              {quickStats.completedChores}
            </Text>
            <Text style={{ fontSize: 12, color: '#666', fontWeight: '500' }}>
              Completed
            </Text>
          </View>
        </View>

        {/* Pending Approvals */}
        {pendingApprovals.length > 0 && (
          <View style={{ marginBottom: 24, paddingHorizontal: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' }}>
                Pending Approvals
              </Text>
              <TouchableOpacity>
                <Text style={{ color: '#2196F3', fontWeight: '500' }}>
                  See All
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ gap: 12 }}>
              {pendingApprovals.map((item) => (
                <View key={item.id} style={{ 
                  flexDirection: 'row', 
                  backgroundColor: 'white', 
                  padding: 16, 
                  borderRadius: 12, 
                  alignItems: 'center',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.1,
                  shadowRadius: 3,
                  elevation: 2,
                }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: '#1A1A1A' }}>
                      {item.child}
                    </Text>
                    <Text style={{ fontSize: 14, color: '#666', marginVertical: 2 }}>
                      {item.chore}
                    </Text>
                    <Text style={{ fontSize: 14, color: '#4CAF50', fontWeight: '500' }}>
                      +{item.points} pts
                    </Text>
                  </View>
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    <TouchableOpacity style={{ 
                      backgroundColor: '#4CAF50', 
                      padding: 8, 
                      borderRadius: 8 
                    }}>
                      <Ionicons name="checkmark" size={20} color="white" />
                    </TouchableOpacity>
                    <TouchableOpacity style={{ 
                      backgroundColor: '#FF6B6B', 
                      padding: 8, 
                      borderRadius: 8 
                    }}>
                      <Ionicons name="close" size={20} color="white" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Children Overview */}
        {children.length > 0 && (
          <View style={{ marginBottom: 24, paddingHorizontal: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' }}>
                Children Overview
              </Text>
              <TouchableOpacity>
                <Text style={{ color: '#2196F3', fontWeight: '500' }}>
                  See All
                </Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20, paddingHorizontal: 20 }}>
              {children.map((child) => (
                <View key={child.id} style={{ 
                  backgroundColor: 'white', 
                  padding: 16, 
                  borderRadius: 16, 
                  marginRight: 12, 
                  width: 140, 
                  alignItems: 'center',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 2,
                }}>
                  <View style={{ 
                    width: 50, 
                    height: 50, 
                    borderRadius: 25, 
                    backgroundColor: '#E3F2FD', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    marginBottom: 8 
                  }}>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#2196F3' }}>
                      {child.avatar}
                    </Text>
                  </View>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 4 }}>
                    {child.name}
                  </Text>
                  <Text style={{ fontSize: 14, color: '#4CAF50', fontWeight: '600', marginBottom: 8 }}>
                    {child.points} points
                  </Text>
                  <View style={{ flexDirection: 'row', gap: 12, marginBottom: 12 }}>
                    <View style={{ alignItems: 'center' }}>
                      <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' }}>
                        {choresData.chores.filter(chore => 
                          chore.status === 'completed' && chore.claimedBy === child.name
                        ).length}
                      </Text>
                      <Text style={{ fontSize: 10, color: '#666' }}>
                        Done
                      </Text>
                    </View>
                    <View style={{ alignItems: 'center' }}>
                      <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' }}>
                        {choresData.chores.filter(chore => 
                          chore.status === 'claimed' && chore.claimedBy === child.name
                        ).length}
                      </Text>
                      <Text style={{ fontSize: 10, color: '#666' }}>
                        Pending
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity style={{ 
                    backgroundColor: '#E3F2FD', 
                    paddingHorizontal: 12, 
                    paddingVertical: 6, 
                    borderRadius: 8 
                  }}>
                    <Text style={{ color: '#2196F3', fontSize: 12, fontWeight: '500' }}>
                      View Profile
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Recent Activity */}
        {recentActivity.length > 0 && (
          <View style={{ marginBottom: 24, paddingHorizontal: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' }}>
                Recent Activity
              </Text>
              <TouchableOpacity>
                <Text style={{ color: '#2196F3', fontWeight: '500' }}>
                  See All
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ gap: 12 }}>
              {recentActivity.map((activity) => (
                <View key={activity.id} style={{ 
                  flexDirection: 'row', 
                  backgroundColor: 'white', 
                  padding: 16, 
                  borderRadius: 12, 
                  alignItems: 'center',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.1,
                  shadowRadius: 3,
                  elevation: 2,
                }}>
                  <View style={{ marginRight: 12 }}>
                    <Ionicons 
                      name="checkmark-circle" 
                      size={20} 
                      color="#4CAF50" 
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: '#1A1A1A' }}>
                      {activity.child}
                    </Text>
                    <Text style={{ fontSize: 14, color: '#666', marginVertical: 2 }}>
                      {activity.action}
                    </Text>
                    <Text style={{ fontSize: 12, color: '#999' }}>
                      {activity.time}
                    </Text>
                  </View>
                  <Text style={{ 
                    fontSize: 16, 
                    fontWeight: 'bold',
                    color: '#4CAF50'
                  }}>
                    +{activity.points}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Quick Actions - Only show if user is parent */}
        {currentUser?.role === 'parent' && (
          <View style={{ marginBottom: 24, paddingHorizontal: 20 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 16 }}>
              Quick Actions
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
              <TouchableOpacity style={{ 
                width: '48%', 
                backgroundColor: '#E8F5E8', 
                padding: 20, 
                borderRadius: 16, 
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 2,
              }}>
                <Ionicons name="add-circle" size={28} color="#4CAF50" />
                <Text style={{ marginTop: 8, fontSize: 14, fontWeight: '500', color: '#1A1A1A', textAlign: 'center' }}>
                  Add Chore
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={{ 
                width: '48%', 
                backgroundColor: '#E3F2FD', 
                padding: 20, 
                borderRadius: 16, 
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 2,
              }}>
                <Ionicons name="gift" size={28} color="#2196F3" />
                <Text style={{ marginTop: 8, fontSize: 14, fontWeight: '500', color: '#1A1A1A', textAlign: 'center' }}>
                  Create Reward
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={{ 
                width: '48%', 
                backgroundColor: '#E8F5E8', 
                padding: 20, 
                borderRadius: 16, 
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 2,
              }}>
                <Ionicons name="stats-chart" size={28} color="#4CAF50" />
                <Text style={{ marginTop: 8, fontSize: 14, fontWeight: '500', color: '#1A1A1A', textAlign: 'center' }}>
                  Reports
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={{ 
                width: '48%', 
                backgroundColor: '#E3F2FD', 
                padding: 20, 
                borderRadius: 16, 
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 2,
              }}>
                <Ionicons name="settings" size={28} color="#2196F3" />
                <Text style={{ marginTop: 8, fontSize: 14, fontWeight: '500', color: '#1A1A1A', textAlign: 'center' }}>
                  Settings
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

export default Home