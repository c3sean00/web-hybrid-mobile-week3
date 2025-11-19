import React from 'react';
import {Appbar} from 'react-native-paper';

interface Props {
  navigation: any;
  route: any;
  back?: any;
}

const CustomAppBar = ({navigation, route, back}: Props) => {
  const title = route?.name || 'App';

  const navigateToSecond = () => navigation.navigate('Second');
  const goBack = () => navigation.goBack();

  return (
    <Appbar.Header>
      {back ? (
        <Appbar.BackAction onPress={goBack} />
      ) : (
        <Appbar.Action icon="arrow-right" onPress={navigateToSecond} />
      )}
      <Appbar.Content title={title} />
    </Appbar.Header>
  );
};

export default CustomAppBar;