import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

const {Screen, Navigator} = createBottomTabNavigator();

import Login from '../screens/login';
import Cadastro from '../screens/cadastro';
import Boasvindas from '../screens/boasvindas';
import Inspecao from '../screens/Inspecao';

export default function BottomTabsRoutes(){ 
    return(
        <Navigator>
            <Screen 
                name='pag-login'
                component={Login}
                options={{
                    title: 'Página de Login',
                    headerTintColor: 'red'
                }}
            />
            <Screen 
                name='pag-cadastro'
                component={Cadastro}
            />
            <Screen 
                name='pag-boasvindas'
                component={Boasvindas}
            />
            <Screen 
                name='pag-inspecao'
                component={Inspecao}
            />
        </Navigator>
    )
}
