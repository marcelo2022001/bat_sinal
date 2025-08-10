import React from "react";
import { View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import { styles } from './Style'; // Corrigido para importação nomeada
import { BatLogo } from "../../components/LogoHome/LogoHome";
import { BatButton } from "../../components/BtnActivateBatSignal/BtnActivateBatSignal"; // Importação do botão

export default function Home() {
    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <BatLogo />
            </View>

            {/* Input */}
            <View style={styles.inputContainer}>
                <BatButton />
            </View>

            <StatusBar style="light" />
        </View>
    );
}
