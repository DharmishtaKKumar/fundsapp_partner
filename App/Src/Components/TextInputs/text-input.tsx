import React, { useEffect, useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { COLORS, Styles } from '../../../Theme';
import { _formatToRupees } from '../../../Helper/converter';

type TextInputProps = {
  id: string;
  type: number;
  label: string;
  placeHolder: string;
  isMandatory: boolean;
  value: any;
  focusId: string;
  secureTextEntry: boolean;
  returnKeyType: 'done' | 'go' | 'next' | 'search' | 'send';
  autoCapitalize: 'words' | 'characters' | 'none' | 'sentences';
  autoCompleteType: string;
  autoFocus?: boolean;
  keyboardType: string;
  maxLength?: number;
  error: string;
  prefix: any;
  suffix: any;
  editable?: boolean;
  info?: string;
  multiline?: boolean;
  inputRef?: React.Ref<TextInput>;
  onFocus?: () => void;
  onBlur?: () => void;
  onChangeText?: (text: string | number) => void;
  onSubmitEditing?: () => void;
  is_otp?: boolean;
  amountFormatted?: boolean;
};

const CustomTextInput: React.FC<TextInputProps> = (props: TextInputProps) => {
  const [value, setValue] = useState('');
  const [maxLength, setMaxLength] = useState<number | null>(null);

  useEffect(() => {
    if (props.amountFormatted) {
      if (!props.value || Number(props.value) === 0) {
        setValue('');
        return;
      }

      let numeric = props.value.toString().replace(/[^0-9]/g, '');

      if (props.maxLength && numeric.length > props.maxLength) {
        numeric = numeric.slice(0, props.maxLength);
      }

      const formatted = _formatToRupees(numeric);
      setValue(formatted);
    } else {
      setValue(props.value?.toString() || '');
    }
  }, [props.value, props.amountFormatted, props.maxLength]);

  useEffect(() => {
    if (!props.amountFormatted || !props.maxLength) {
      setMaxLength(null);
      return;
    }
    const extended_length = props.maxLength == 7 ? 2 : 3;
    setMaxLength(props.maxLength + extended_length);
  }, [props.maxLength, props.amountFormatted]);

  const handleChangeText = (val: string) => {
    const trimmedVal = val.trim();

    if (props.amountFormatted) {
      let new_val = val.replace(/[^\w\s]/gi, '');

      new_val =
        Number(new_val) == 0
          ? '0'
          : new_val.slice(0, props.maxLength || val.length).replace(/^0+/, '');

      if (trimmedVal === '') {
        props.onChangeText?.('');
        setValue('');
        return;
      }

      const numeric_text = new_val.replace(/[^0-9]/g, '');
      props.onChangeText?.(Number(numeric_text));
      setValue(new_val);
    } else {
      if (trimmedVal === '') {
        props.onChangeText?.('');
        setValue('');
        return;
      }

      props.onChangeText?.(val);
    }
  };

  return (
    <View>
      {/* Label */}
      <Text
        style={[
          Styles.rubikRegular,
          Styles.fontSize12,
          Styles.lineHeight16,
          Styles.colorDarkCharcoal,
          Styles.marginBottom4,
        ]}
      >
        {props.label}
        {props.isMandatory && <Text style={[Styles.colorLavaRed]}> *</Text>}
      </Text>

      {/* Input wrapper */}
      <View
        style={[
          props.type === 1
            ? [Styles.height120, Styles.justifyCenter]
            : [Styles.height48, Styles.justifyCenter],
        ]}
      >
        <TextInput
          ref={props.inputRef}
          value={props.amountFormatted ? value : props.value?.toString() || ''}
          placeholder={props.placeHolder}
          editable={props.editable}
          autoCorrect={false}
          spellCheck={false}
          allowFontScaling={false}
          returnKeyType={props.returnKeyType}
          secureTextEntry={false}
          keyboardType={props.keyboardType}
          maxLength={props.maxLength && maxLength ? maxLength : props.maxLength}
          autoCapitalize={props.autoCapitalize}
          autoFocus={props.autoFocus}
          onChangeText={handleChangeText}
          onSubmitEditing={props.onSubmitEditing}
          placeholderTextColor={COLORS.GREY_OPACITY_80}
          selectionColor={COLORS.LIGHT_GREY}
          cursorColor={COLORS.PRIMARY_COLOR}
          onFocus={props.onFocus}
          onBlur={props.onBlur}
          multiline={props.multiline}
          scrollEnabled={true}
          textAlignVertical={props.multiline ? 'top' : 'center'}
          style={[
            props.type === 1 ? [Styles.height120, Styles.backgroundColorBlack] : Styles.height48,
            Styles.backgroundColorPureWhite,
            Styles.borderRadius12,
            Styles.borderWidth1,
            Styles.borderColorDarkGainsboro,
            Styles.rubikRegular,
            Styles.fontSize16,
            // Styles.lineHeight20,
            Styles.colorBlack,
            props.prefix != null ? Styles.paddingLeft24 : Styles.paddingLeft16,
            {
              paddingRight: 16,
              paddingTop: props.multiline ? 12 : 0,
              paddingBottom: props.multiline ? 12 : 0,
            },
          ]}
        />

        {/* Prefix */}
        {props.prefix && (
          <Text
            style={[
              Styles.positionAbsolute,
              Styles.colorDarkCharcoal,
              Styles.fontSize16,
              Styles.lineHeight23,
              Styles.rubikRegular,
              Styles.paddingTop12,
              Styles.paddingBottom16,
              Styles.paddingLeft12,
            ]}
          >
            {props.prefix}
          </Text>
        )}

        {/* Suffix */}
        {props.suffix && (
          <Text
            style={[
              Styles.position,
              Styles.alignSelfFlexEnd,
              Styles.colorDarkCharcoal,
              Styles.marginRight12,
              Styles.fontSize16,
              Styles.lineHeight28,
              Styles.rubikRegular,
            ]}
          >
            {props.suffix}
          </Text>
        )}
      </View>

      {/* Info Text */}
      {props.info && (
        <Text
          style={[
            Styles.fontSize10,
            Styles.lineHeight16,
            Styles.rubikRegular,
            Styles.colorDarkCharcoal,
          ]}
        >
          {props.info}
        </Text>
      )}

      {/* Error Text */}
      {!!props.error && (
        <View style={[Styles.marginTop2]}>
          <Text
            style={[
              Styles.rubikRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorLavaRed,
            ]}
          >
            {'* '}
            {props.error}
          </Text>
        </View>
      )}
    </View>
  );
};

export default CustomTextInput;
