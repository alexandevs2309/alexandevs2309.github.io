import ComponentTypesOriginal from '@theme-original/NavbarItem/ComponentTypes';
import { SearchPill, ThemeToggle, VersionChip } from '../../components/NavbarExtras';

const ComponentTypes = {
  ...ComponentTypesOriginal,
  'custom-themeToggle': ThemeToggle,
  'custom-searchPill': SearchPill,
  'custom-versionChip': VersionChip,
};

export default ComponentTypes;
