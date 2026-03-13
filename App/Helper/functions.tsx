import Clipboard from '@react-native-clipboard/clipboard';
import Toast from 'react-native-toast-message';

export const _copyToClipboard = (item: string): void => {
  Clipboard.setString(item);
  console.log('itemm:::', item);
  Toast.show({ type: 'success', text1: 'Successfully copied' });
};
