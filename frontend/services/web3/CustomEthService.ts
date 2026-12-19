import { ethers } from 'ethers';
import { useWeb3Auth } from './web3auth';

const CustomEthService = () => {
  const EditionDropABI =  require('../../abi/EditionDrop.json');
  const EditionABI =  require('../../abi/Edition.json');
  const { provider, getSigner} = useWeb3Auth();

  const checkNFTOwner = async (contractAddress: string, tokenId: number, isEditionDrop: boolean) => {
    try {
      const signer = await getSigner(); 
      if (signer != undefined) {
        const address = await signer.getAddress();
        if (isEditionDrop) {
          const contract = new ethers.Contract( contractAddress , EditionDropABI , signer );
          const result = ethers.utils.formatUnits(await contract.balanceOf(address, tokenId),0)
          return result;
        } else {
          const contract = new ethers.Contract( contractAddress , EditionABI , signer );
          const result = ethers.utils.formatUnits(await contract.balanceOf(address, tokenId),0)
          console.log(contract, result)
          return result;
        };
      };
    } catch (error) {
      console.error("Error", error);
    }
  };
  
  return { checkNFTOwner };
};

export default CustomEthService;
