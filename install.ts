import {
    CEP78Client,
    MetadataMutability,
    NFTIdentifierMode,
    NFTKind,
    NFTMetadataKind,
    NFTOwnershipMode
} from "casper-cep78-js-client";

import {
    FAUCET_KEYS,
    getAccountInfo,
    getAccountNamedKeyValue,
    getBinary,
    getDeploy,
    MASTER_KEY_PAIR_PATH,
} from "./common";

const install = async () => {

    const cc = new CEP78Client(process.env.NODE_URL!, process.env.NETWORK_NAME!);

    const collectionName = "CSDJ Test 007";

    const wasm:Uint8Array = getBinary(`${MASTER_KEY_PAIR_PATH}/wasm/contract.wasm`);

    console.log(wasm);

    const installDeploy = cc.install(
        {
            collectionName: collectionName,
            collectionSymbol: "TEST007",
            totalTokenSupply: "3000",
            identifierMode: NFTIdentifierMode.Ordinal,
            metadataMutability: MetadataMutability.Mutable,
            nftKind: NFTKind.Digital,
            nftMetadataKind: NFTMetadataKind.Raw,
            ownershipMode: NFTOwnershipMode.Transferable

        },
        "250000000000",
        FAUCET_KEYS.publicKey,
        [FAUCET_KEYS],
        wasm
    );

    const hash = await installDeploy.send(process.env.NODE_URL!);

    console.log(`... Contract installation deployHash: ${hash}`);

    await getDeploy(process.env.NODE_URL!, hash);

    console.log(`... Contract installed successfully.`);

    const accountInfo = await getAccountInfo(
        process.env.NODE_URL!,
        FAUCET_KEYS.publicKey
    );

    console.log(`... Account Info: `);
    console.log(JSON.stringify(accountInfo, null, 2));

    const contractHash = await getAccountNamedKeyValue(
        accountInfo,
        `cep78_contract_hash_${collectionName}`
    );

    const contractPackageHash = await getAccountNamedKeyValue(
        accountInfo,
        `cep78_contract_package_${collectionName}`
    );

    console.log(`... Contract Hash: ${contractHash}`);
    console.log(`... Contract Package Hash: ${contractPackageHash}`);

}

install();