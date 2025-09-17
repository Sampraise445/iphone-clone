import React from "react"
import Model from "./components/Model"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Highlights from "./components/Highlights"
const App = () => {


  return(
   <main className="bg-black">
<Navbar / > 
<Hero /> 
<Highlights />
<Model />
   </main>
  )
}

{/* 

import React from 'react';
import {keyboardAvoidingView, styleSheet, KeyboardAvoidingView, Platform, TextInput,} from 'react-native';


const styles= Stylesheet.create({

container: {

flex: 1,
backgroundColor: '#fff',
alignItem: 'center',
justifyContent: 'center',

},

textStyle: {
textAlign: 'center',
... Platform.select ({
ios: {
fontFamily: 'AvenirNext.Regular',
},

android: {
fontFamily: 'Roboto'
},

}),

},

largeText: {
fontSize: 18,b
},

smallText: {
fontSize: 18,
},

textInput: {
backgroundColor: '#666',
color: '#fff',
height: 40,
weight: 300,
marginTop: 20,
paddingHorizontal: 10,
marginHorizontal: 20,
alignSelf: 'center',
}

})


<keyboardAvoidingView style={styles.container}>

<Text style={[styles.largeText, styles.textStyle]}> san francisco </Text>
<Text style={[styles.smallText, styles.textStyle]}> light Cloud </Text>
<Text style={[styles.largeText, styles.textStyle]}> 24 </Text>

<TextInput 
autoCorrect={false}
placeholder='search any city'
placeholderTextColor= 'white'
style={style.textInput}
clearButtonMode= 'always'
/>





</keyboardAvoidingView>



*/}


export default App