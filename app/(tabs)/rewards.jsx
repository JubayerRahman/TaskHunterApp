import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'

// Import JSON data
import rewardsData from '../../assets/data/rewards.json'

const Rewards = () => {
  const [rewards, setRewards] = useState(rewardsData.rewards)
  const [categories] = useState(rewardsData.categories)
  const [filter, setFilter] = useState('all')
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingReward, setEditingReward] = useState(null)
  const [newReward, setNewReward] = useState({
    title: '',
    description: '',
    points: '',
    category: 'entertainment'
  })

  // Helper functions using the categories from JSON
  const getCategoryInfo = (categoryValue) => {
    return categories.find(cat => cat.value === categoryValue) || categories.find(cat => cat.value === 'other')
  }

  const filteredRewards = rewards.filter(reward => {
    if (filter === 'all') return reward.isActive
    if (filter === 'active') return reward.isActive
    if (filter === 'inactive') return !reward.isActive
    return true
  })

  const addReward = () => {
    const reward = {
      id: rewards.length + 1,
      ...newReward,
      points: parseInt(newReward.points),
      isActive: true,
      createdAt: new Date().toISOString().split('T')[0]
    }
    setRewards([...rewards, reward])
    setNewReward({
      title: '',
      description: '',
      points: '',
      category: 'entertainment'
    })
    setShowAddForm(false)
  }

  const updateReward = () => {
    setRewards(rewards.map(reward => 
      reward.id === editingReward.id 
        ? { ...editingReward, points: parseInt(editingReward.points) }
        : reward
    ))
    setEditingReward(null)
  }

  const toggleRewardStatus = (id) => {
    setRewards(rewards.map(reward => 
      reward.id === id 
        ? { ...reward, isActive: !reward.isActive }
        : reward
    ))
  }

  const deleteReward = (id) => {
    setRewards(rewards.filter(reward => reward.id !== id))
  }

  const startEdit = (reward) => {
    setEditingReward({...reward})
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      {/* Header */}
      <View style={{ padding: 20, paddingBottom: 10 }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 4 }}>
          Rewards Store
        </Text>
        <Text style={{ fontSize: 16, color: '#666' }}>
          Children can redeem points for awesome rewards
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
          <Ionicons name="gift" size={24} color="#4CAF50" />
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginVertical: 4 }}>
            {rewards.filter(r => r.isActive).length}
          </Text>
          <Text style={{ fontSize: 12, color: '#666', fontWeight: '500' }}>
            Active Rewards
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
            {Math.min(...rewards.filter(r => r.isActive).map(r => r.points)) || 0}
          </Text>
          <Text style={{ fontSize: 12, color: '#666', fontWeight: '500' }}>
            Lowest Price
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
          <Ionicons name="star" size={24} color="#4CAF50" />
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginVertical: 4 }}>
            {Math.max(...rewards.filter(r => r.isActive).map(r => r.points)) || 0}
          </Text>
          <Text style={{ fontSize: 12, color: '#666', fontWeight: '500' }}>
            Highest Price
          </Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={{ flexDirection: 'row', padding: 20, paddingTop: 10, gap: 8 }}>
        {['all', 'active', 'inactive'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={{
              flex: 1,
              paddingVertical: 12,
              paddingHorizontal: 16,
              borderRadius: 12,
              backgroundColor: filter === tab ? 
                (tab === 'active' ? '#E8F5E8' : 
                 tab === 'inactive' ? '#FFEBEE' : '#1A1A1A') : 
                '#F0F0F0',
              alignItems: 'center'
            }}
            onPress={() => setFilter(tab)}
          >
            <Text style={{ 
              fontSize: 14, 
              fontWeight: '600', 
              color: filter === tab ? 
                (tab === 'all' ? 'white' : '#1A1A1A') : 
                '#666' 
            }}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Add Reward Button */}
      <View style={{ paddingHorizontal: 20, marginBottom: 16 }}>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#4CAF50',
            padding: 16,
            borderRadius: 12,
            gap: 8
          }}
          onPress={() => setShowAddForm(true)}
        >
          <Ionicons name="add" size={20} color="white" />
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
            Add New Reward
          </Text>
        </TouchableOpacity>
      </View>

      {/* Rewards List */}
      <ScrollView style={{ flex: 1, paddingHorizontal: 20 }} showsVerticalScrollIndicator={false}>
        <View style={{ gap: 16, paddingBottom: 20 }}>
          {filteredRewards.map((reward) => {
            const categoryInfo = getCategoryInfo(reward.category)
            return (
              <View
                key={reward.id}
                style={{
                  backgroundColor: 'white',
                  padding: 20,
                  borderRadius: 16,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 2,
                  borderLeftWidth: 4,
                  borderLeftColor: categoryInfo.color,
                  opacity: reward.isActive ? 1 : 0.6
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <Ionicons 
                        name={categoryInfo.icon} 
                        size={20} 
                        color={categoryInfo.color} 
                      />
                      <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' }}>
                        {reward.title}
                      </Text>
                    </View>
                    <Text style={{ fontSize: 14, color: '#666', marginBottom: 8, lineHeight: 20 }}>
                      {reward.description}
                    </Text>
                    
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                      <View style={{ 
                        paddingHorizontal: 8, 
                        paddingVertical: 4, 
                        borderRadius: 6,
                        backgroundColor: categoryInfo.color + '20'
                      }}>
                        <Text style={{ 
                          fontSize: 12, 
                          fontWeight: '600', 
                          color: categoryInfo.color 
                        }}>
                          {categoryInfo.label}
                        </Text>
                      </View>
                      
                      {!reward.isActive && (
                        <View style={{ 
                          paddingHorizontal: 8, 
                          paddingVertical: 4, 
                          borderRadius: 6,
                          backgroundColor: '#FF6B6B20'
                        }}>
                          <Text style={{ 
                            fontSize: 12, 
                            fontWeight: '600', 
                            color: '#FF6B6B' 
                          }}>
                            Inactive
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                  
                  <View style={{ alignItems: 'flex-end', gap: 8 }}>
                    <View style={{ 
                      paddingHorizontal: 12, 
                      paddingVertical: 6, 
                      borderRadius: 20,
                      backgroundColor: '#4CAF50',
                      minWidth: 60,
                      alignItems: 'center'
                    }}>
                      <Text style={{ 
                        fontSize: 16, 
                        fontWeight: 'bold', 
                        color: 'white' 
                      }}>
                        {reward.points}
                      </Text>
                      <Text style={{ 
                        fontSize: 10, 
                        color: 'white',
                        marginTop: -2
                      }}>
                        points
                      </Text>
                    </View>
                  </View>
                </View>
                
                {/* Action Buttons */}
                <View style={{ 
                  flexDirection: 'row', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  marginTop: 16,
                  paddingTop: 16,
                  borderTopWidth: 1,
                  borderTopColor: '#F0F0F0'
                }}>
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    <TouchableOpacity
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 4,
                        backgroundColor: '#E3F2FD',
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderRadius: 8
                      }}
                      onPress={() => startEdit(reward)}
                    >
                      <Ionicons name="create" size={16} color="#2196F3" />
                      <Text style={{ color: '#2196F3', fontSize: 12, fontWeight: '500' }}>
                        Edit
                      </Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 4,
                        backgroundColor: reward.isActive ? '#FFF3E0' : '#E8F5E8',
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderRadius: 8
                      }}
                      onPress={() => toggleRewardStatus(reward.id)}
                    >
                      <Ionicons 
                        name={reward.isActive ? 'eye-off' : 'eye'} 
                        size={16} 
                        color={reward.isActive ? '#FF9800' : '#4CAF50'} 
                      />
                      <Text style={{ 
                        color: reward.isActive ? '#FF9800' : '#4CAF50', 
                        fontSize: 12, 
                        fontWeight: '500' 
                      }}>
                        {reward.isActive ? 'Deactivate' : 'Activate'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  
                  <TouchableOpacity
                    style={{
                      padding: 6,
                      borderRadius: 6,
                      backgroundColor: '#FFEBEE'
                    }}
                    onPress={() => deleteReward(reward.id)}
                  >
                    <Ionicons name="trash" size={16} color="#FF6B6B" />
                  </TouchableOpacity>
                </View>
              </View>
            )
          })}
        </View>
      </ScrollView>

      {/* Add/Edit Reward Modal */}
      <Modal
        visible={showAddForm || editingReward}
        animationType="slide"
        transparent={true}
      >
        <View style={{ 
          flex: 1, 
          backgroundColor: 'rgba(0,0,0,0.5)', 
          justifyContent: 'center', 
          padding: 20 
        }}>
          <View style={{ 
            backgroundColor: 'white', 
            borderRadius: 16,
            padding: 24,
            maxHeight: '80%'
          }}>
            <Text style={{ 
              fontSize: 20, 
              fontWeight: 'bold', 
              marginBottom: 20, 
              color: '#1A1A1A',
              textAlign: 'center'
            }}>
              {editingReward ? 'Edit Reward' : 'Create New Reward'}
            </Text>
            
            <ScrollView showsVerticalScrollIndicator={false}>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: '#E0E0E0',
                  borderRadius: 8,
                  padding: 12,
                  marginBottom: 12,
                  fontSize: 16
                }}
                placeholder="Reward Title"
                value={editingReward ? editingReward.title : newReward.title}
                onChangeText={(text) => editingReward 
                  ? setEditingReward({...editingReward, title: text})
                  : setNewReward({...newReward, title: text})
                }
              />
              
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: '#E0E0E0',
                  borderRadius: 8,
                  padding: 12,
                  marginBottom: 12,
                  fontSize: 16,
                  height: 80
                }}
                placeholder="Description"
                multiline
                value={editingReward ? editingReward.description : newReward.description}
                onChangeText={(text) => editingReward 
                  ? setEditingReward({...editingReward, description: text})
                  : setNewReward({...newReward, description: text})
                }
              />
              
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: '#E0E0E0',
                  borderRadius: 8,
                  padding: 12,
                  marginBottom: 12,
                  fontSize: 16
                }}
                placeholder="Points Required"
                keyboardType="numeric"
                value={editingReward ? editingReward.points.toString() : newReward.points}
                onChangeText={(text) => editingReward 
                  ? setEditingReward({...editingReward, points: text})
                  : setNewReward({...newReward, points: text})
                }
              />

              <Text style={{ fontSize: 14, fontWeight: '600', marginBottom: 8, color: '#666' }}>
                Category
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat.value}
                    style={{
                      paddingHorizontal: 12,
                      paddingVertical: 8,
                      borderRadius: 8,
                      backgroundColor: (editingReward ? editingReward.category : newReward.category) === cat.value 
                        ? cat.color 
                        : cat.color + '20',
                      borderWidth: 2,
                      borderColor: (editingReward ? editingReward.category : newReward.category) === cat.value 
                        ? cat.color 
                        : 'transparent'
                    }}
                    onPress={() => editingReward 
                      ? setEditingReward({...editingReward, category: cat.value})
                      : setNewReward({...newReward, category: cat.value})
                    }
                  >
                    <Text style={{ 
                      fontSize: 12, 
                      fontWeight: '600', 
                      color: (editingReward ? editingReward.category : newReward.category) === cat.value 
                        ? 'white' 
                        : cat.color 
                    }}>
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
                <TouchableOpacity
                  style={{
                    flex: 1,
                    backgroundColor: '#4CAF50',
                    padding: 12,
                    borderRadius: 8,
                    alignItems: 'center'
                  }}
                  onPress={editingReward ? updateReward : addReward}
                >
                  <Text style={{ color: 'white', fontWeight: '600' }}>
                    {editingReward ? 'Update Reward' : 'Create Reward'}
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={{
                    flex: 1,
                    backgroundColor: '#FF6B6B',
                    padding: 12,
                    borderRadius: 8,
                    alignItems: 'center'
                  }}
                  onPress={() => {
                    setShowAddForm(false)
                    setEditingReward(null)
                    setNewReward({
                      title: '',
                      description: '',
                      points: '',
                      category: 'entertainment'
                    })
                  }}
                >
                  <Text style={{ color: 'white', fontWeight: '600' }}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}

export default Rewards