import { Link } from "expo-router";
import { Button, ImageBackground, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  return (
  
    <ImageBackground style={styles.kite} source={require('../assets/images/kiteLogin.jpg')} resizeMode="cover">
      <KeyboardAvoidingView behavior={Platform.OS === 'android' ? 'padding' : 'height'}>
        <View >
          <Text style={styles.title}>Kite or Knot</Text>
          <Link href={"/home"}>
              <Button title="for now"></Button>
          </Link> 
          <TextInput placeholder="Username" style={styles.inputBox}></TextInput>
          <TextInput placeholder="Password" style={styles.inputBox}></TextInput>
            <Button title="Login"/>
            <Text>Or</Text>
            <Link href={"/signUp"}>
              <Button title="Sign Up"/> 
            </Link>
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );

}

const styles = StyleSheet.create({
  login:{
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
    marginTop: 0,
  },
  inputBox: {
    borderWidth: 1,
    borderRadius: 10,
    width:250,
    marginTop: 10,
    backgroundColor: 'white',
  },
  logBtn:{
    borderRadius: 8,
    alignSelf: 'center',
  },
  title:{
    fontSize: 50,
    marginTop:30,
    marginBottom: 0,
  },
  kite: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
  
})
