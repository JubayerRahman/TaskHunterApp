import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'

// Import JSON data
import usersData from '../../assets/data/users.json'
import choresData from '../../assets/data/chores.json'

const Children = () => {
  // Get current user data
  const currentUser = usersData.users.find(user => user.id === usersData.currentUserId)
  
  // Get children for current parent from users data
  const children = usersData.users
    .filter(user => user.role === 'child' && user.parentId === currentUser?.id)
    .map(child => {
      // Calculate child stats from chores data
      const completedChores = choresData.chores.filter(
        chore => chore.status === 'completed' && chore.claimedBy === child.name
      )
      
      const pendingChores = choresData.chores.filter(
        chore => chore.status === 'claimed' && chore.claimedBy === child.name
      )
      
      const availableChores = choresData.chores.filter(
        chore => chore.status === 'available'
      )
      
      const totalPointsEarned = completedChores.reduce((sum, chore) => sum + chore.points, 0)
      const pendingPoints = pendingChores.reduce((sum, chore) => sum + chore.points, 0)

      return {
        id: child.id,
        name: child.name,
        email: child.email,
        currentPoints: child.points,
        totalPointsEarned,
        pendingPoints,
        completedCount: completedChores.length,
        pendingCount: pendingChores.length,
        availableCount: availableChores.length,
        avatar: child.name.charAt(0),
        recentActivity: completedChores.slice(0, 2) // Last 2 completed chores
      }
    })

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return '#4CAF50'
    if (percentage >= 60) return '#8BC34A'
    if (percentage >= 40) return '#FFC107'
    if (percentage >= 20) return '#FF9800'
    return '#FF6B6B'
  }

  const getPerformanceText = (completedCount, availableCount) => {
    const totalChores = completedCount + availableCount
    if (totalChores === 0) return 'No activity yet'
    
    const percentage = (completedCount / totalChores) * 100
    if (percentage >= 80) return 'Excellent! 🎉'
    if (percentage >= 60) return 'Great job! 👍'
    if (percentage >= 40) return 'Good progress 💪'
    if (percentage >= 20) return 'Keep going! 📈'
    return 'Getting started 🌱'
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      {/* Header */}
      <View style={{ padding: 20, paddingBottom: 10 }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 4 }}>
          Children Profiles
        </Text>
        <Text style={{ fontSize: 16, color: '#666' }}>
          Monitor progress and manage your children's activities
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
            {children.length}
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
          <Ionicons name="trophy" size={24} color="#2196F3" />
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginVertical: 4 }}>
            {children.reduce((sum, child) => sum + child.completedCount, 0)}
          </Text>
          <Text style={{ fontSize: 12, color: '#666', fontWeight: '500' }}>
            Completed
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
          <Ionicons name="time" size={24} color="#4CAF50" />
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginVertical: 4 }}>
            {children.reduce((sum, child) => sum + child.pendingCount, 0)}
          </Text>
          <Text style={{ fontSize: 12, color: '#666', fontWeight: '500' }}>
            Pending
          </Text>
        </View>
      </View>

      {/* Children List */}
      <ScrollView style={{ flex: 1, paddingHorizontal: 20 }} showsVerticalScrollIndicator={false}>
        <View style={{ gap: 20, paddingBottom: 20 }}>
          {children.map((child) => {
            const performancePercentage = child.completedCount + child.availableCount > 0 
              ? (child.completedCount / (child.completedCount + child.availableCount)) * 100 
              : 0
            
            return (
              <View
                key={child.id}
                style={{
                  backgroundColor: 'white',
                  padding: 20,
                  borderRadius: 16,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 2,
                }}
              >
                {/* Child Header */}
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
                  <View style={{ 
                    width: 60, 
                    height: 60, 
                    borderRadius: 30, 
                    backgroundColor: '#E3F2FD', 
                    justifyContent: 'center', 
                    alignItems: 'center',
                    marginRight: 12
                  }}>
                    <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#2196F3' }}>
                      {child.avatar}
                    </Text>
                  </View>
                  
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 4 }}>
                      {child.name}
                    </Text>
                    <Text style={{ fontSize: 14, color: '#666', marginBottom: 4 }}>
                      {child.email}
                    </Text>
                    <Text style={{ 
                      fontSize: 12, 
                      color: getProgressColor(performancePercentage),
                      fontWeight: '600'
                    }}>
                      {getPerformanceText(child.completedCount, child.availableCount)}
                    </Text>
                  </View>
                </View>

                {/* Points Summary */}
                <View style={{ 
                  flexDirection: 'row', 
                  backgroundColor: '#F8F9FA', 
                  padding: 16, 
                  borderRadius: 12,
                  marginBottom: 16
                }}>
                  <View style={{ flex: 1, alignItems: 'center' }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#4CAF50' }}>
                      {child.currentPoints}
                    </Text>
                    <Text style={{ fontSize: 12, color: '#666' }}>Current Points</Text>
                  </View>
                  
                  <View style={{ width: 1, backgroundColor: '#E0E0E0', marginHorizontal: 16 }} />
                  
                  <View style={{ flex: 1, alignItems: 'center' }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#2196F3' }}>
                      {child.totalPointsEarned}
                    </Text>
                    <Text style={{ fontSize: 12, color: '#666' }}>Total Earned</Text>
                  </View>
                  
                  <View style={{ width: 1, backgroundColor: '#E0E0E0', marginHorizontal: 16 }} />
                  
                  <View style={{ flex: 1, alignItems: 'center' }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#FF9800' }}>
                      {child.pendingPoints}
                    </Text>
                    <Text style={{ fontSize: 12, color: '#666' }}>Pending</Text>
                  </View>
                </View>

                {/* Progress Stats */}
                <View style={{ marginBottom: 16 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: '#666' }}>Progress Overview</Text>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: '#1A1A1A' }}>
                      {child.completedCount} / {child.completedCount + child.availableCount} completed
                    </Text>
                  </View>
                  
                  <View style={{ 
                    height: 8, 
                    backgroundColor: '#F0F0F0', 
                    borderRadius: 4,
                    overflow: 'hidden'
                  }}>
                    <View style={{ 
                      height: '100%', 
                      backgroundColor: getProgressColor(performancePercentage),
                      width: `${Math.min(performancePercentage, 100)}%`,
                      borderRadius: 4
                    }} />
                  </View>
                </View>

                {/* Chores Summary */}
                <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
                  <View style={{ 
                    flex: 1, 
                    backgroundColor: '#E8F5E8', 
                    padding: 12, 
                    borderRadius: 8,
                    alignItems: 'center'
                  }}>
                    <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1A1A1A', marginTop: 4 }}>
                      {child.completedCount}
                    </Text>
                    <Text style={{ fontSize: 12, color: '#666' }}>Completed</Text>
                  </View>
                  
                  <View style={{ 
                    flex: 1, 
                    backgroundColor: '#FFF3E0', 
                    padding: 12, 
                    borderRadius: 8,
                    alignItems: 'center'
                  }}>
                    <Ionicons name="time" size={20} color="#FF9800" />
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1A1A1A', marginTop: 4 }}>
                      {child.pendingCount}
                    </Text>
                    <Text style={{ fontSize: 12, color: '#666' }}>Pending</Text>
                  </View>
                  
                  <View style={{ 
                    flex: 1, 
                    backgroundColor: '#E3F2FD', 
                    padding: 12, 
                    borderRadius: 8,
                    alignItems: 'center'
                  }}>
                    <Ionicons name="list" size={20} color="#2196F3" />
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1A1A1A', marginTop: 4 }}>
                      {child.availableCount}
                    </Text>
                    <Text style={{ fontSize: 12, color: '#666' }}>Available</Text>
                  </View>
                </View>

                {/* Recent Activity */}
                {child.recentActivity.length > 0 && (
                  <View>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 8 }}>
                      Recent Activity
                    </Text>
                    <View style={{ gap: 8 }}>
                      {child.recentActivity.map((activity, index) => (
                        <View 
                          key={index}
                          style={{ 
                            flexDirection: 'row', 
                            alignItems: 'center', 
                            padding: 12,
                            backgroundColor: '#F8F9FA',
                            borderRadius: 8
                          }}
                        >
                          <Ionicons name="checkmark-circle" size={16} color="#4CAF50" style={{ marginRight: 8 }} />
                          <Text style={{ flex: 1, fontSize: 14, color: '#666' }}>
                            {activity.title}
                          </Text>
                          <Text style={{ fontSize: 14, fontWeight: '600', color: '#4CAF50' }}>
                            +{activity.points}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}

                {/* Action Buttons */}
                <View style={{ 
                  flexDirection: 'row', 
                  gap: 8,
                  marginTop: 16,
                  paddingTop: 16,
                  borderTopWidth: 1,
                  borderTopColor: '#F0F0F0'
                }}>
                  <TouchableOpacity
                    style={{
                      flex: 1,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 4,
                      backgroundColor: '#E3F2FD',
                      padding: 12,
                      borderRadius: 8
                    }}
                  >
                    <Ionicons name="eye" size={16} color="#2196F3" />
                    <Text style={{ color: '#2196F3', fontSize: 14, fontWeight: '500' }}>
                      View Details
                    </Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={{
                      flex: 1,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 4,
                      backgroundColor: '#E8F5E8',
                      padding: 12,
                      borderRadius: 8
                    }}
                  >
                    <Ionicons name="gift" size={16} color="#4CAF50" />
                    <Text style={{ color: '#4CAF50', fontSize: 14, fontWeight: '500' }}>
                      Add Points
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Children