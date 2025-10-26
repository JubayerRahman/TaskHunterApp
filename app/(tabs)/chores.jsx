import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons, FontAwesome } from '@expo/vector-icons'

// Import JSON data
import choresData from '../../assets/data/chores.json'

const Chores = () => {
  const [chores, setChores] = useState(choresData.chores)
  const [filter, setFilter] = useState('all')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newChore, setNewChore] = useState({
    title: '',
    description: '',
    points: '',
    dueDate: '',
    category: 'cleaning'
  })

  const filteredChores = chores.filter(chore => {
    if (filter === 'all') return true
    if (filter === 'available') return chore.status === 'available'
    if (filter === 'claimed') return chore.status === 'claimed'
    if (filter === 'completed') return chore.status === 'completed'
    return true
  })

  const addChore = () => {
    const chore = {
      id: chores.length + 1,
      ...newChore,
      points: parseInt(newChore.points),
      status: 'available',
      claimedBy: null
    }
    setChores([...chores, chore])
    setNewChore({
      title: '',
      description: '',
      points: '',
      dueDate: '',
      category: 'cleaning'
    })
    setShowAddForm(false)
  }

  const claimChore = (id) => {
    // In real app, this would assign to current child user
    setChores(chores.map(chore => 
      chore.id === id 
        ? { ...chore, status: 'claimed', claimedBy: 'Current Child' }
        : chore
    ))
  }

  const approveChore = (id) => {
    setChores(chores.map(chore => 
      chore.id === id 
        ? { ...chore, status: 'completed' }
        : chore
    ))
  }

  const unclaimChore = (id) => {
    setChores(chores.map(chore => 
      chore.id === id 
        ? { ...chore, status: 'available', claimedBy: null }
        : chore
    ))
  }

  const deleteChore = (id) => {
    setChores(chores.filter(chore => chore.id !== id))
  }

  const getCategoryIcon = (category) => {
    const icons = {
      cleaning: 'sparkles',
      school: 'book',
      pets: 'paw',
      kitchen: 'restaurant',
      garden: 'leaf',
      other: 'list'
    }
    return icons[category] || 'list'
  }

  const getCategoryColor = (category) => {
    const colors = {
      cleaning: '#4CAF50',
      school: '#2196F3',
      pets: '#FF9800',
      kitchen: '#9C27B0',
      garden: '#4CAF50',
      other: '#607D8B'
    }
    return colors[category] || '#607D8B'
  }

  const getStatusColor = (status) => {
    const colors = {
      available: '#4CAF50',
      claimed: '#FF9800',
      completed: '#2196F3'
    }
    return colors[status] || '#607D8B'
  }

  const getStatusText = (status) => {
    const texts = {
      available: 'Available',
      claimed: 'Claimed',
      completed: 'Completed'
    }
    return texts[status] || status
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      {/* Header */}
      <View style={{ padding: 20, paddingBottom: 10 }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 4 }}>
          Available Chores
        </Text>
        <Text style={{ fontSize: 16, color: '#666' }}>
          Children can claim tasks and earn points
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
          <Ionicons name="list" size={24} color="#4CAF50" />
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginVertical: 4 }}>
            {chores.length}
          </Text>
          <Text style={{ fontSize: 12, color: '#666', fontWeight: '500' }}>
            Total Chores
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
          <Ionicons name="checkmark-circle" size={24} color="#2196F3" />
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginVertical: 4 }}>
            {chores.filter(c => c.status === 'available').length}
          </Text>
          <Text style={{ fontSize: 12, color: '#666', fontWeight: '500' }}>
            Available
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
            {chores.filter(c => c.status === 'completed').length}
          </Text>
          <Text style={{ fontSize: 12, color: '#666', fontWeight: '500' }}>
            Completed
          </Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={{ flexDirection: 'row', padding: 20, paddingTop: 10, gap: 8 }}>
        {['all', 'available', 'claimed', 'completed'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={{
              flex: 1,
              paddingVertical: 8,
              paddingHorizontal: 12,
              borderRadius: 12,
              backgroundColor: filter === tab ? 
                (tab === 'available' ? '#E8F5E8' : 
                 tab === 'claimed' ? '#FFF3E0' : 
                 tab === 'completed' ? '#E3F2FD' : '#1A1A1A') : 
                '#F0F0F0',
              alignItems: 'center'
            }}
            onPress={() => setFilter(tab)}
          >
            <Text style={{ 
              fontSize: 12, 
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

      {/* Add Chore Button */}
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
          onPress={() => setShowAddForm(!showAddForm)}
        >
          <Ionicons name="add" size={20} color="white" />
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
            Create New Chore
          </Text>
        </TouchableOpacity>
      </View>

      {/* Add Chore Form */}
      {showAddForm && (
        <View style={{ 
          margin: 20, 
          padding: 20, 
          backgroundColor: 'white', 
          borderRadius: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 2,
        }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 16, color: '#1A1A1A' }}>
            Create New Chore
          </Text>
          
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: '#E0E0E0',
              borderRadius: 8,
              padding: 12,
              marginBottom: 12,
              fontSize: 16
            }}
            placeholder="Chore Title"
            value={newChore.title}
            onChangeText={(text) => setNewChore({...newChore, title: text})}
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
            value={newChore.description}
            onChangeText={(text) => setNewChore({...newChore, description: text})}
          />
          
          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 12 }}>
            <TextInput
              style={{
                flex: 1,
                borderWidth: 1,
                borderColor: '#E0E0E0',
                borderRadius: 8,
                padding: 12,
                fontSize: 16
              }}
              placeholder="Points"
              keyboardType="numeric"
              value={newChore.points}
              onChangeText={(text) => setNewChore({...newChore, points: text})}
            />
            
            <TextInput
              style={{
                flex: 1,
                borderWidth: 1,
                borderColor: '#E0E0E0',
                borderRadius: 8,
                padding: 12,
                fontSize: 16
              }}
              placeholder="Due Date (YYYY-MM-DD)"
              value={newChore.dueDate}
              onChangeText={(text) => setNewChore({...newChore, dueDate: text})}
            />
          </View>

          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: '#4CAF50',
                padding: 12,
                borderRadius: 8,
                alignItems: 'center'
              }}
              onPress={addChore}
            >
              <Text style={{ color: 'white', fontWeight: '600' }}>Create Chore</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: '#FF6B6B',
                padding: 12,
                borderRadius: 8,
                alignItems: 'center'
              }}
              onPress={() => setShowAddForm(false)}
            >
              <Text style={{ color: 'white', fontWeight: '600' }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Chores List */}
      <ScrollView style={{ flex: 1, paddingHorizontal: 20 }} showsVerticalScrollIndicator={false}>
        <View style={{ gap: 12, paddingBottom: 20 }}>
          {filteredChores.map((chore) => (
            <View
              key={chore.id}
              style={{
                backgroundColor: 'white',
                padding: 16,
                borderRadius: 16,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 2,
                borderLeftWidth: 4,
                borderLeftColor: getStatusColor(chore.status)
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <Ionicons 
                      name={getCategoryIcon(chore.category)} 
                      size={20} 
                      color={getCategoryColor(chore.category)} 
                    />
                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' }}>
                      {chore.title}
                    </Text>
                  </View>
                  <Text style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>
                    {chore.description}
                  </Text>
                  
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                      <Ionicons name="calendar" size={16} color="#666" />
                      <Text style={{ fontSize: 12, color: '#666' }}>{chore.dueDate}</Text>
                    </View>
                    
                    {chore.claimedBy && (
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                        <Ionicons name="person" size={16} color="#666" />
                        <Text style={{ fontSize: 12, color: '#666' }}>{chore.claimedBy}</Text>
                      </View>
                    )}
                  </View>
                </View>
                
                <View style={{ alignItems: 'flex-end', gap: 8 }}>
                  <Text style={{ 
                    fontSize: 18, 
                    fontWeight: 'bold', 
                    color: '#4CAF50' 
                  }}>
                    +{chore.points}
                  </Text>
                  
                  <View style={{ 
                    paddingHorizontal: 8, 
                    paddingVertical: 4, 
                    borderRadius: 6,
                    backgroundColor: getStatusColor(chore.status) + '20'
                  }}>
                    <Text style={{ 
                      fontSize: 12, 
                      fontWeight: '600', 
                      color: getStatusColor(chore.status) 
                    }}>
                      {getStatusText(chore.status)}
                    </Text>
                  </View>
                </View>
              </View>
              
              {/* Action Buttons */}
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginTop: 12,
                paddingTop: 12,
                borderTopWidth: 1,
                borderTopColor: '#F0F0F0'
              }}>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  {chore.status === 'available' && (
                    <TouchableOpacity
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 4,
                        backgroundColor: '#E8F5E8',
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderRadius: 8
                      }}
                      onPress={() => claimChore(chore.id)}
                    >
                      <Ionicons name="hand-left" size={16} color="#4CAF50" />
                      <Text style={{ color: '#4CAF50', fontSize: 12, fontWeight: '500' }}>
                        Claim
                      </Text>
                    </TouchableOpacity>
                  )}
                  
                  {chore.status === 'claimed' && (
                    <>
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
                        onPress={() => approveChore(chore.id)}
                      >
                        <Ionicons name="checkmark" size={16} color="#2196F3" />
                        <Text style={{ color: '#2196F3', fontSize: 12, fontWeight: '500' }}>
                          Approve
                        </Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 4,
                          backgroundColor: '#FFF3E0',
                          paddingHorizontal: 12,
                          paddingVertical: 6,
                          borderRadius: 8
                        }}
                        onPress={() => unclaimChore(chore.id)}
                      >
                        <Ionicons name="close" size={16} color="#FF9800" />
                        <Text style={{ color: '#FF9800', fontSize: 12, fontWeight: '500' }}>
                          Unclaim
                        </Text>
                      </TouchableOpacity>
                    </>
                  )}
                </View>
                
                <TouchableOpacity
                  style={{
                    padding: 6,
                    borderRadius: 6,
                    backgroundColor: '#FFEBEE'
                  }}
                  onPress={() => deleteChore(chore.id)}
                >
                  <Ionicons name="trash" size={16} color="#FF6B6B" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Chores