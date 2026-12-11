export type MetadataValue =
  | string
  | number
  | boolean
  | string[]
  | MetadataValue[]
  | { [key: string]: MetadataValue }
  | null
  | undefined;

export interface MetadataField {
  typeName: string;
  multiple?: boolean;
  typeClass?: 'primitive' | 'controlledVocabulary' | 'compound' | string;
  value?: any;
}

export interface MetadataBlock {
  displayName?: string;
  name?: string;
  fields?: MetadataField[];
}

export interface DatasetLicense {
  name?: string;
  uri?: string;
  iconUri?: string;
  rightsIdentifier?: string;
  rightsIdentifierScheme?: string;
  schemeUri?: string;
  languageCode?: string;
}

export interface DatasetFile {
  label?: string;
  restricted?: boolean;
  version?: number;
  datasetVersionId?: number;
  dataFile?: {
    id?: number;
    persistentId?: string;
    filename?: string;
    contentType?: string;
    friendlyType?: string;
    filesize?: number;
    storageIdentifier?: string;
    rootDataFileId?: number;
    md5?: string;
    checksum?: { type?: string; value?: string };
    tabularData?: boolean;
    creationDate?: string;
    lastUpdateTime?: string;
    fileAccessRequest?: boolean;
  };
}

export interface DatasetVersion {
  id?: number;
  datasetId?: number;
  datasetPersistentId?: string;
  datasetType?: string;
  storageIdentifier?: string;
  internalVersionNumber?: number;
  versionState?: string;
  latestVersionPublishingState?: string;
  lastUpdateTime?: string;
  createTime?: string;
  license?: DatasetLicense;
  fileAccessRequest?: boolean;
  metadataBlocks: Record<string, MetadataBlock>;
  files?: DatasetFile[];
}

export type FlattenedMetadata = Record<string, Record<string, MetadataValue>>;

export class DatasetContext {
    readonly license?: DatasetLicense;
    readonly files: DatasetFile[];
    readonly metadata: FlattenedMetadata;
    readonly metadataBlocks: Record<string, MetadataBlock>;
    readonly metadataJson: any;

    constructor(version: DatasetVersion) {
        this.license = version.license;
        this.files = version.files ?? [];
        this.metadataBlocks = version.metadataBlocks ?? {};
        this.metadata = this.flattenMetadataBlocks(this.metadataBlocks);
        this.metadataJson = version;
    }

    flattenMetadataBlocks(blocks: Record<string, MetadataBlock>): FlattenedMetadata {
        return Object.fromEntries(
            Object.entries(blocks).map(([blockName, block]) => {
                const values: Record<string, MetadataValue> = {};
                for (const field of block?.fields ?? []) {
                    values[field.typeName] = this.parseMetadataField(field);
                }
                return [blockName, values];
            })
        );
    }

    parseMetadataField(field: MetadataField): MetadataValue {
        if (!field || typeof field !== 'object') return field;

        const value = field.value;

        if (field.typeClass === 'compound' && value) {
            const parseChildren = (item: Record<string, MetadataField>) =>
                Object.fromEntries(
                    Object.values(item).map((child) => [child.typeName, this.parseMetadataField(child)])
                );

            return Array.isArray(value) ? value.map(parseChildren) : parseChildren(value);
        }

        return value;
    }
}
