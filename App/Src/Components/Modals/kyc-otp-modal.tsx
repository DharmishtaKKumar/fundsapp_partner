/*
 *   File : kyc-otp-modal.tsx
 *   Author URI : https://evoqins.com
 *   Description : KYC OTP verification modal (6-digit)
 *   Integrations : @sbaiahmed1/react-native-blur
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  TextInput,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { BlurView } from '@sbaiahmed1/react-native-blur';

import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { PrimaryButton } from '../Buttons';

// props
type KycOtpModalProps = {
  show: boolean;
  mobileNumber?: string;
  email?: string;
  onClose?: () => void;
  onSubmit?: (otp: string) => void;
  onResend?: () => void;
};

const RESEND_SECONDS = 30;

const KycOtpModal: React.FC<KycOtpModalProps> = (props: KycOtpModalProps) => {
  const inputRef = useRef<TextInput>(null);

  const [otp, setOtp] = useState<string>('');
  const [otpError, setOtpError] = useState<string>('');
  const [timer, setTimer] = useState<number>(RESEND_SECONDS);
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  // subtitle target: prefer mobile number (prefixed with +91), else email
  const target = props.mobileNumber ? `+91 ${props.mobileNumber}` : props.email ?? '';

  // reset state whenever the modal re-opens
  useEffect(() => {
    if (props.show) {
      setOtp('');
      setOtpError('');
      setTimer(RESEND_SECONDS);
      setApiLoading(false);
    }
  }, [props.show]);

  // clear error on edit + dismiss keyboard when full
  useEffect(() => {
    setOtpError('');
    if (otp.length === 6) {
      Keyboard.dismiss();
    }
  }, [otp]);

  // resend timer (only while visible)
  useEffect(() => {
    if (!props.show || timer <= 0) return;
    const id = setTimeout(() => setTimer((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timer, props.show]);

  // digits-only, capped at 6
  const _handleChange = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 6);
    setOtp(digits);
  };

  const _handleResend = () => {
    setTimer(RESEND_SECONDS);
    props.onResend?.();
  };

  const _handleVerify = () => {
    if (otp.length !== 6) {
      setOtpError('Please enter the 6 digit OTP');
      return;
    }
    setApiLoading(true);
    setTimeout(() => {
      props.onSubmit?.(otp);
      setApiLoading(false);
    }, 300);
  };

  const _onClose = () => {
    props.onClose?.();
  };

  // display as XXX-XXX
  const displayOtp = otp.length > 3 ? `${otp.slice(0, 3)}-${otp.slice(3)}` : otp;
  const timerText = timer.toString().padStart(2, '0');

  return (
    <Modal
      statusBarTranslucent
      animationType="slide"
      transparent
      visible={props.show}
      onRequestClose={_onClose}
    >
      <View style={[Styles.positionAbsolute]}>
        <BlurView
          style={[Styles.positionAbsolute]}
          blurType="light"
          blurAmount={1}
          reducedTransparencyFallbackColor="white"
        />
      </View>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={[Styles.flexOne, Styles.alignItemsCenter, Styles.justifyFlexEnd]}
      >
        <View
          style={[
            Styles.borderWidth2,
            Styles.borderColorWhite,
            Styles.fullWidth,
            Styles.borderTopLeftRadius32,
            Styles.borderTopRightRadius32,
            Styles.backgroundColorPureWhite,
          ]}
        >
          <View style={[Styles.padding16]}>
            {/* drag handle */}
            <View
              style={[
                Styles.alignSelfCenter,
                Styles.height4,
                Styles.Width44,
                Styles.borderRadius4,
                Styles.colorIronSideGrey,
                Styles.marginBottom16,
              ]}
            />

            {/* title */}
            <Text
              style={[
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.rubikMedium,
                Styles.colorCynder,
              ]}
            >
              Enter OTP sent to
            </Text>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.rubikRegular,
                Styles.colorCynder,
                Styles.marginTop4,
              ]}
            >
              Enter the 6-digit OTP sent on {target}
            </Text>

            {/* label */}
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.rubikRegular,
                Styles.colorCynder,
                Styles.marginTop16,
              ]}
            >
              Enter 6 digit OTP
            </Text>

            {/* input */}
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => inputRef.current?.focus()}
              style={[
                Styles.height48,
                Styles.borderWidth1,
                otpError.length ? Styles.borderColorLavaRed : Styles.borderColorDarkGainsboro,
                Styles.borderRadius12,
                Styles.justifyCenter,
                Styles.marginTop8,
                Styles.paddingHorizontal16,
              ]}
            >
              <TextInput
                ref={inputRef}
                value={displayOtp}
                onChangeText={_handleChange}
                keyboardType="number-pad"
                maxLength={7}
                autoFocus={true}
                placeholder="123-456"
                placeholderTextColor={COLORS.GREY_OPACITY_80}
                allowFontScaling={false}
                style={[Styles.fontSize16, Styles.rubikRegular, Styles.colorCynder, { padding: 0 }]}
              />
            </TouchableOpacity>

            {/* resend */}
            <View style={[Styles.rowCenter, Styles.justifyFlexEnd, Styles.marginTop8]}>
              <TouchableOpacity activeOpacity={0.8} disabled={timer !== 0} onPress={_handleResend}>
                <Text
                  style={[
                    timer !== 0 ? Styles.colorCynder : Styles.colorPrimary,
                    Styles.fontSize12,
                    Styles.rubikRegular,
                    Styles.lineHeight16,
                  ]}
                >
                  {timer !== 0 ? `Resend OTP(00.${timerText}s)` : 'Resend OTP'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* error */}
            {otpError.length !== 0 && (
              <Text
                style={[
                  Styles.rubikRegular,
                  Styles.fontSize10,
                  Styles.lineHeight14,
                  Styles.colorLavaRed,
                  Styles.marginTop4,
                ]}
              >
                {'* '}
                {otpError}
              </Text>
            )}
          </View>

          {/* safety text */}
          <View style={[Styles.rowCenter, Styles.justifyCenter, Styles.marginTop8]}>
            <Image
              source={Images.secure}
              style={{ width: 16, height: 16, marginRight: 6 }}
              resizeMode="contain"
            />
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.rubikRegular,
                Styles.colorCynder,
              ]}
            >
              Your data is safe and secure
            </Text>
          </View>

          {/* verify */}
          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
            <PrimaryButton
              disabled={apiLoading}
              is_both={false}
              is_regular={true}
              onPress={_handleVerify}
              label={'Verify'}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default KycOtpModal;
