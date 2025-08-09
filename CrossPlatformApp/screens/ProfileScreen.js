import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ProfileScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.infoContainer}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>Umesha</Text>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>umesha@example.com</Text>
        </View>
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => alert('Edit Profile Clicked')}
          >
            <Text style={styles.buttonText}>Edit Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.buttonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f7f7f7' 
  },
  header: { 
    backgroundColor: '#4CAF50', 
    padding: 20, 
    borderBottomLeftRadius: 20, 
    borderBottomRightRadius: 20 
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#fff' 
  },
  body: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#E8F0F2', 
    
  },
  infoContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    
    marginBottom: 20 
  },
  label: { 
    fontSize: 18, 
    color: '#333' 
  },
  value: { 
    fontSize: 18, 
    color: '#666' 
  },
  buttonContainer: { 
    justifyContent: 'center', 
    alignItems: 'center', 
    width: '50%', 
    marginTop: 20 
  },
  button: { 
    backgroundColor: '#03A9F4', 
    padding: 10, 
    borderRadius: 10, 
    width: '50%', 
    alignItems: 'center', 
    marginBottom: 10 
  },
  buttonText: { 
    color: '#fff', 
    fontSize: 16 
  }
});

export default ProfileScreen;