import UseCasePage from '@/components/use-case-page';
import { getUseCase } from '@/lib/use-cases';
import { buildUseCaseMetadata } from '@/lib/use-case-metadata';

const item = getUseCase('lease-contract-review')!;
export const metadata = buildUseCaseMetadata(item);

export default function LeaseContractReview() {
  return <UseCasePage item={item} />;
}
