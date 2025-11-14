import { View, Text , StyleSheet, ImageBackground, Pressable } from 'react-native'
import React from 'react'
import icedCoffeImg from "@/assets/images/coffee-icon.png"
import { Link } from 'expo-router'

const app = () => {
  return (
    <View style = {styles.container}>
      <ImageBackground 
      source={icedCoffeImg}
      resizeMode='cover'
      style = {styles.images}
      >
      <Text style = {styles.title}>Coffe Shop</Text>
      <Link href = "/contact" style = {{marginHorizontal: 'auto'}} asChild >
      <Pressable style = {styles.button}>
        <Text style = {styles.buttonText}>
      Contact Us
      </Text>
      </Pressable>
      </Link>
      </ImageBackground>
    </View>
  )
}

export default app

const styles = StyleSheet.create({
  container :{
    flex: 1,
    flexDirection: 'column',
  },

  images:{
    height: '100%',
    width: '100%',
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },

  title :{
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: '#000000a0',
    marginBottom: 120,
  },
  link:{
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    textDecorationLine: 'underline',
    backgroundColor: '#000000a0',
    padding: 4,
  },

  button:{
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.75)',
    padding: 6,
    
  },
  buttonText :{
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 4,
  },

  



})