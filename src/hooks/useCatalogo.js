import { useContext } from 'react';
import { CatalogoContext } from '../context/CatalogoContexto';
export default function useCatalogo() {
  return useContext(CatalogoContext);
}
