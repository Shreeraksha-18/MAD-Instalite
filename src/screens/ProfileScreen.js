import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import DeviceInfo from 'react-native-device-info';

const ProfileScreen = () => {
  const [battery, setBattery] = useState(0);

  
  useEffect(() => {
    DeviceInfo.getBatteryLevel().then(level => {
      setBattery(level * 100);
    });
  }, []);

  
  const posts = [
    { id: '1', image: require('../assets/Pic1.jpg') },
    { id: '2', image: require('../assets/Pic2.jpg') },
    { id: '3', image: require('../assets/Pic3.jpeg') },
    { id: '4', image: require('../assets/Pic4.jpg') },
    { id: '5', image: require('../assets/Pic5.webp') },
    { id: '6', image: require('../assets/Pic1.jpg') }
  ];

  return (
    <View style={styles.container}>
      
      
      <View style={styles.profileHeader}>
        <Image
          source={require('../assets/Pic2.jpg')}
          style={styles.profileImage}
        />
        <Text style={styles.username}>emma_wat</Text>
        <Text style={styles.battery}>
          Battery Level: {battery.toFixed(0)}%
        </Text>
      </View>

      
      <FlatList
        data={posts}
        numColumns={3}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Image source={item.image} style={styles.gridImage} />
        )}
      />

    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  profileHeader: {
    alignItems: 'center',
    padding: 15
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10
  },
  username: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  battery: {
    marginTop: 5,
    fontSize: 16,
    color: 'green'
  },
  gridImage: {
    width: '33%',
    height: 120,
    margin: 1
  }
});

...

[Message clipped]  View entire message

KEERTHANA R
5:57 PM (0 minutes ago)
to me

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function RegisterScreen({ navigation }) {

  const [name,setName] = useState('');
  const [lastName,setLastName] = useState('');
  const [phoneNumber,setPhoneNumber] = useState('');
  const [dateOfBirth,setDateOfBirth] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [confirmPassword,setConfirmPassword] = useState('');

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>Register</Text>

      <TextInput
        placeholder="Name"
        placeholderTextColor="gray"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Last Name"
        placeholderTextColor="gray"
        style={styles.input}
        value={lastName}
        onChangeText={setLastName}
      />

      <TextInput
       placeholder="Phone Number"
       style={styles.input}
       keyboardType="phone-pad"
      />
      <TextInput
        placeholder="Date of Birth"
        placeholderTextColor="gray"
        style={styles.input}
        value={dateOfBirth}
        onChangeText={setDateOfBirth}
      />

      <TextInput
        placeholder="Email"
        placeholderTextColor="gray"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="gray"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        placeholder="Confirm Password"
        placeholderTextColor="gray"
        style={styles.input}
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

container:{
flex:1,
justifyContent:'center',
padding:30,
backgroundColor:'white'
},

logo:{
fontSize:32,
fontWeight:'bold',
textAlign:'center',
marginBottom:40
},

input:{
borderWidth:1,
borderColor:'#ccc',
padding:10,
marginBottom:15,
borderRadius:8
},

button:{
backgroundColor:'#3897f0',
padding:12,
borderRadius:8
},

buttonText:{
color:'white',
textAlign:'center',
fontWeight:'bold'
},

link:{
textAlign:'center',
marginTop:15,
color:'#3897f0'
}

});