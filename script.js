const connectBtn = document.getElementById("connectBtn");
const statusText = document.getElementById("status");
const addressText = document.getElementById("address");
const networkText = document.getElementById("network");
const balanceText = document.getElementById("balance");

let provider;
let signer;

// CHECK WALLET

function getProvider() {
  if (window.ethereum) return window.ethereum;
  return null;
}

// CONNECT WALLET

async function connectWallet() {
  const injectedProvider = getProvider();

  if (!injectedProvider) {
    alert("Core Wallet belum terinstall");
    return;
  }

  try {
    // request akun
    const accounts = await injectedProvider.request({
      method: "eth_requestAccounts",
    });

    const address = accounts[0];
    statusText.innerText = "Connected";
    addressText.innerText = address;

    // ethers provider
    provider = new ethers.BrowserProvider(injectedProvider);
    signer = await provider.getSigner();

    // network
    const network = await provider.getNetwork();

    if (network.chainId !== 43113n) {
      networkText.innerText = "Wrong Network";
      alert("Pindahkan ke Avalanche Fuji Testnet");
      return;
    }

    networkText.innerText = "Avalanche Fuji";

    // balance
    const balance = await provider.getBalance(address);
    balanceText.innerText = ethers.formatEther(balance);

    connectBtn.innerText = "Wallet Connected";
    connectBtn.disabled = true;
  } catch (err) {
    console.error(err);
    alert("Gagal connect wallet");
  }
}

// =========================
// EVENT
// =========================
connectBtn.addEventListener("click", connectWallet);

/*
❌ JANGAN PAKE AUTO RELOAD DULU
Ini penyebab infinite refresh

window.ethereum.on("accountsChanged", () => location.reload());
window.ethereum.on("chainChanged", () => location.reload());
*/
