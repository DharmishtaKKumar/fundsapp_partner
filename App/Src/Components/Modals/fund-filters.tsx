/*
 *   File :fund-filters.jsx
 *   Author URI : https://evoqins.com
 *   Description : fund filters modal
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, Modal, TouchableOpacity, FlatList } from 'react-native';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';

import { BlurView } from '@sbaiahmed1/react-native-blur';
import { PrimaryButton } from '../Buttons';
import Icon from '../../../Assets/icon';
import { SearchInput } from '../TextInputs';

interface SubFilter {
  id: number;
  name: string;
}

// Raw filter option as it arrives from the API — AMC options use `label`, others use `name`.
interface RawFilterOption {
  id: number;
  name?: string;
  label?: string;
  equity_types?: SubFilter[];
  types?: SubFilter[];
}

// Raw filter group as it arrives from the API.
interface RawFilterGroup {
  id: number;
  name: string;
  filterType: 'radio' | 'checkbox';
  filters: RawFilterOption[];
}

// Normalized option used internally (label folded into name).
type FilterOption = {
  id: number;
  name: string;
  types?: SubFilter[];
};

// Normalized group used internally (name -> title, derived selection key).
type FilterGroup = {
  id: number;
  key: keyof SelectedFilters;
  title: string;
  filterType: 'radio' | 'checkbox';
  filters: FilterOption[];
};

type CategoryFilter = {
  name: string;
  types: number[];
};

type SelectedFilters = {
  sort_by: number | null;
  categories: CategoryFilter[];
  risk: number[];
  amc: number[];
};

type FundFiltersProps = {
  show: boolean;
  filters: RawFilterGroup[];
  selectedFilters?: SelectedFilters;
  onClose: () => void;
  onSubmit: (selectedFilters: SelectedFilters) => void;
};

// Maps an API group name to the corresponding key in SelectedFilters.
const KEY_BY_TITLE: Record<string, keyof SelectedFilters> = {
  'sort by': 'sort_by',
  category: 'categories',
  categories: 'categories',
  'risk profile': 'risk',
  risk: 'risk',
  amc: 'amc',
};

// Normalizes raw API filter groups into the shape the modal renders with.
const normalizeFilters = (groups: RawFilterGroup[] = []): FilterGroup[] =>
  groups.map((group) => ({
    id: group.id,
    key: KEY_BY_TITLE[group.name?.trim().toLowerCase()] ?? 'amc',
    title: group.name,
    filterType: group.filterType,
    filters: (group.filters || []).map((option) => ({
      ...option,
      name: option.name ?? option.label ?? '',
    })),
  }));

const FundFiltersModal: React.FC<FundFiltersProps> = (props: FundFiltersProps) => {
  const filterGroups = useMemo(() => normalizeFilters(props.filters), [props.filters]);

  const [activeGroup, setActiveGroup] = useState<FilterGroup | undefined>(filterGroups[0]);

  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>({
    sort_by: null,
    categories: [],
    risk: [],
    amc: [],
  });
  const [filteredList, setFilteredList] = useState<any[]>([]);

  useEffect(() => {
    if (props.selectedFilters) {
      setSelectedFilters(props.selectedFilters);
    } else {
      setSelectedFilters({
        sort_by: null,
        categories: [],
        risk: [],
        amc: [],
      });
    }
  }, [props.selectedFilters, props.show]);

  // Keep the active group pointing at the latest normalized group data.
  useEffect(() => {
    if (!filterGroups.length) return;
    setActiveGroup((prev) => filterGroups.find((g) => g.id === prev?.id) ?? filterGroups[0]);
  }, [filterGroups]);

  useEffect(() => {
    setFilteredList(activeGroup?.filters || []);
  }, [activeGroup]);

  useEffect(() => {
    console.log('filters:', JSON.stringify(props.filters));
  }, [props.filters]);

  // handle onClose
  const _onClose = () => {
    props.onClose?.();
  };

  //Function to clear all the filters
  const _handleClearAll = () => {
    setSelectedFilters({
      sort_by: null,
      categories: [],
      risk: [],
      amc: [],
    });
  };

  // Function - handle search
  const _handleSearch = (text: string) => {
    const query = text.trim().toLowerCase();
    const source = activeGroup?.filters || [];

    if (!query) {
      setFilteredList(source);
      return;
    }
    setFilteredList(source.filter((item) => item.name.toLowerCase().includes(query)));
  };

  //Function to handle the selected filters
  const _handleSelectedFilter = (item: FilterOption, group: FilterGroup) => {
    if (group.key === 'sort_by') {
      setSelectedFilters((prev) => ({
        ...prev,
        sort_by: item.id,
      }));
    }

    if (group.key === 'risk' || group.key === 'amc') {
      setSelectedFilters((prev) => {
        const existing = prev[group.key];
        const alreadySelected = existing.includes(item.id);

        return {
          ...prev,
          [group.key]: alreadySelected
            ? existing.filter((i) => i !== item.id)
            : [...existing, item.id],
        };
      });
    }

    if (group.key === 'categories') {
      setSelectedFilters((prev) => {
        const exists = prev.categories.find((c) => c.name === item.name);

        if (exists) {
          return {
            ...prev,
            categories: prev.categories.filter((c) => c.name !== item.name),
          };
        }

        return {
          ...prev,
          categories: [...prev.categories, { name: item.name, types: [] }],
        };
      });
    }
  };

  const _handleSubFilter = (parent: FilterOption, subId: number) => {
    setSelectedFilters((prev) => {
      const categories = [...prev.categories];
      const index = categories.findIndex((c) => c.name === parent.name);

      if (index === -1) return prev;

      const types = categories[index].types;
      const exists = types.includes(subId);

      categories[index] = {
        ...categories[index],
        types: exists ? types.filter((id) => id !== subId) : [...types, subId],
      };

      return { ...prev, categories };
    });
  };

  //Function to handle the primary button
  const _handlePrimaryButton = () => {
    console.log('applied filters:', JSON.stringify(selectedFilters));
    props.onSubmit(selectedFilters);
    props.onClose?.();
  };

  const renderSubFilters = (item: FilterOption) => {
    const subItems: SubFilter[] = item.types || [];

    if (!subItems.length) return null;

    return (
      <View style={[Styles.marginLeft40]}>
        {subItems.map((sub) => {
          const category = selectedFilters.categories.find((c) => c.name === item.name);
          const isSelected = category?.types.includes(sub.id);
          return (
            <TouchableOpacity
              key={sub.id}
              activeOpacity={CONSTANTS.activeOpacity}
              style={[Styles.rowCenter, Styles.paddingVertical8]}
              onPress={() => _handleSubFilter(item, sub.id)}
            >
              <Icon
                name={isSelected ? 'selected-square-2' : 'unselect-square'}
                size={CONSTANTS.Width20}
                color={isSelected ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                style={[Styles.marginRight4]}
              />
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  isSelected ? Styles.colorPrimary : Styles.colorCynder,
                ]}
              >
                {sub.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  return (
    <Modal
      statusBarTranslucent
      animationType="slide"
      transparent
      visible={props.show}
      onRequestClose={_onClose}
    >
      <View style={[Styles.flexOne, Styles.justifyFlexEnd]}>
        <BlurView
          style={[Styles.positionAbsolute]}
          blurType="light" // "light" | "dark" | "xlight"
          blurAmount={1} // 👈 make this higher (10–25) for visible blur
          reducedTransparencyFallbackColor="white"
        />
        <View
          style={[
            Styles.fullWidth,
            Styles.borderTopLeftRadius32,
            Styles.borderTopRightRadius32,
            Styles.backgroundColorWhiteSmokeOpacity80,
            Styles.maxHeight70,
            Styles.paddingHorizontal16,
            // Styles.justifyFlexEnd,
          ]}
        >
          <View style={[Styles.paddingTop16]}>
            <View
              style={[
                Styles.alignSelfCenter,
                Styles.height1,
                Styles.backgroundColorLightishSilver,
                Styles.Width72,
                Styles.marginBottom8,
              ]}
            />
            <View style={[Styles.rowSpaceCenter]}>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.rubikMedium,
                  Styles.colorCynder,
                ]}
              >
                Filters
              </Text>
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleClearAll()}
              >
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorPrimary,
                    Styles.dottedUnderlinePrimary,
                  ]}
                >
                  Clear All
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={[
                Styles.height1,
                Styles.backgroundColorLightSilver,
                Styles.marginTop16,
                Styles.marginHorizontalMinus16,
              ]}
            />
            <View style={[Styles.rowCenter]}>
              <View
                style={[
                  Styles.width132,
                  Styles.marginLeftMinus16,
                  Styles.borderRightWidth1,
                  Styles.borderColorLightishSilver,
                ]}
              >
                <FlatList
                  data={filterGroups}
                  extraData={activeGroup}
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(item) => item.id.toString()}
                  renderItem={({ item }) => {
                    const isActive = item.id === activeGroup?.id;
                    return (
                      <TouchableOpacity
                        activeOpacity={CONSTANTS.activeOpacity}
                        style={[
                          Styles.paddingHorizontal16,
                          Styles.paddingVertical16,
                          isActive && Styles.backgroundColorPrimaryOpacity30,
                        ]}
                        onPress={() => setActiveGroup(item)}
                      >
                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight24,
                            Styles.rubikRegular,
                            isActive ? Styles.colorPrimary : Styles.colorCynder,
                          ]}
                        >
                          {item.title}
                        </Text>
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>
              <View style={[Styles.width220]}>
                {activeGroup?.key === 'amc' && (
                  <View
                    style={[
                      Styles.marginBottom12,
                      Styles.marginTop16,
                      Styles.height40,
                      Styles.alignSelfCenter,
                    ]}
                  >
                    <SearchInput
                      placeholder={'Search Here'}
                      placeholderTextColor={'#B5B5B7'}
                      type={2}
                      editable={true}
                      autoFocus={false}
                      onPressItem={_handleSearch}
                    />
                  </View>
                )}
                <FlatList
                  data={
                    (activeGroup?.key !== 'amc' ? activeGroup?.filters : filteredList) || []
                  }
                  extraData={selectedFilters}
                  showsVerticalScrollIndicator={false}
                  bounces={false}
                  overScrollMode="never"
                  keyboardShouldPersistTaps="always"
                  keyExtractor={(item) => item.id.toString()}
                  contentContainerStyle={[
                    (activeGroup?.filters?.length ?? 0) > 8 && Styles.paddingBottom220,
                  ]}
                  renderItem={({ item, index }) => {
                    const groupKey = activeGroup?.key;
                    const isSelected =
                      groupKey === 'categories'
                        ? selectedFilters.categories?.some((c) => c.name === item.name)
                        : groupKey === 'sort_by'
                        ? selectedFilters.sort_by === item.id
                        : groupKey
                        ? (selectedFilters[groupKey] as number[])?.includes(item.id)
                        : false;
                    const isFirstItem = index === 0;
                    return (
                      <View>
                        <TouchableOpacity
                          activeOpacity={CONSTANTS.activeOpacity}
                          style={[
                            Styles.paddingHorizontal16,
                            Styles.paddingVertical16,
                            Styles.rowCenter,
                            Styles.spaceBetween,
                            !isFirstItem && Styles.borderTopWidth1,
                            !isFirstItem && Styles.borderColorLightishSilver,
                          ]}
                          // onPress={() => setSelectedFilter(item, activeGroup)}
                          onPress={() => activeGroup && _handleSelectedFilter(item, activeGroup)}
                        >
                          <View style={[Styles.rowCenter]}>
                            {activeGroup?.filterType === 'radio' ? (
                              <Icon
                                name={isSelected ? 'selected-circle' : 'unselected-radio'}
                                size={CONSTANTS.Width20}
                                color={isSelected ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                                style={[Styles.marginRight4]}
                              />
                            ) : (
                              <Icon
                                name={isSelected ? 'selected-square-2' : 'unselect-square'}
                                size={CONSTANTS.Width20}
                                color={isSelected ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                                style={[Styles.marginRight4]}
                              />
                            )}
                            <Text
                              style={[
                                Styles.fontSize14,
                                Styles.lineHeight24,
                                Styles.rubikRegular,
                                Styles.colorCynder,
                              ]}
                            >
                              {item.name}
                            </Text>
                          </View>

                          <View style={[]}>
                            {activeGroup?.key === 'categories' &&
                              (item.types?.length ?? 0) > 0 && (
                              <Icon
                                name={'arrow'}
                                size={CONSTANTS.Width12}
                                color={COLORS.BLACK}
                                style={[
                                  Styles.marginLeft4,
                                  isSelected && renderSubFilters(item) && Styles.transForm180,
                                ]}
                              />
                            )}
                          </View>
                        </TouchableOpacity>
                        {/* Show SubFilters if exist and selected */}
                        {isSelected && renderSubFilters(item)}
                      </View>
                    );
                  }}
                />
              </View>
            </View>
          </View>
        </View>
      </View>
      <View style={[Styles.padding16, Styles.backgroundColorPureWhite]}>
        <PrimaryButton
          disabled={false}
          is_both={false}
          onPress={() => _handlePrimaryButton()}
          label={'Apply'}
        />
      </View>
    </Modal>
  );
};

export default FundFiltersModal;
