// AddressUtils.ts
/**
 * Ethereum address validation. Mirrors the behavior of `isAddress` from web3-utils v1, which this
 * replaces, without pulling in the full web3 dependency tree.
 */

import { keccak_256 } from "@noble/hashes/sha3.js";
import { bytesToHex, utf8ToBytes } from "@noble/hashes/utils.js";

/**
 * Checks an address against its EIP-55 mixed-case checksum.
 *
 * @param address 40 hex characters, without the 0x prefix
 */
const isValidChecksum = (address: string): boolean => {
  const hash = bytesToHex(keccak_256(utf8ToBytes(address.toLowerCase())));

  for (let i = 0; i < 40; i++) {
    const shouldBeUpper = parseInt(hash[i], 16) > 7;
    const char = address[i];
    if ((shouldBeUpper && char.toUpperCase() !== char) || (!shouldBeUpper && char.toLowerCase() !== char)) {
      return false;
    }
  }
  return true;
};

/**
 * Checks if the given string is an Ethereum address. The 0x prefix is optional. An all-lowercase
 * or all-uppercase address is accepted as is; a mixed-case address must have a valid EIP-55
 * checksum.
 */
export const isAddress = (address: string): boolean => {
  if (!/^(0x)?[0-9a-f]{40}$/i.test(address)) {
    return false;
  }

  const hex = address.replace(/^0x/i, "");
  if (/^[0-9a-f]{40}$/.test(hex) || /^[0-9A-F]{40}$/.test(hex)) {
    return true;
  }

  return isValidChecksum(hex);
};
