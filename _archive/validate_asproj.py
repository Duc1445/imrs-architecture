import xml.etree.ElementTree as ET
import os, sys, urllib.parse, re

def validate():
    sys.stdout.reconfigure(encoding='utf-8')
    tree = ET.parse('LAB.asproj')
    root = tree.getroot()
    proj = root[0]
    print('[1] LAB.asproj XML well-formed: OK')

    # Count drivers
    spec = proj.find('architecturalDriversSpec')
    uces = spec.find('useCaseEntityContainer').findall('useCaseEntities')
    ucs = spec.find('useCaseContainer').findall('useCases')
    qas = spec.find('qualityAttributeContainer').findall('qualityAttributes')
    bcs = spec.find('businessConstraintContainer').findall('businessConstraints')
    tcs = spec.find('technicalConstraintContainer').findall('technicalConstraints')
    print(f'[2] Drivers count: {len(uces)} Entities, {len(ucs)} UseCases, {len(qas)} QAs, {len(bcs)} BCs, {len(tcs)} TCs')

    # Check view files
    views_folder = 'views'
    view_items_count = {}
    for fname in os.listdir(views_folder):
        if fname.endswith('.asview'):
            fpath = os.path.join(views_folder, fname)
            v_tree = ET.parse(fpath)
            v_root = v_tree.getroot()
            items = [elem for elem in v_root[0] if elem.tag.endswith('viewItems')]
            view_items_count[fname] = len(items)
    print(f'[3] Checked {len(view_items_count)} view files: {view_items_count}')

    # Check URI references
    missing_files = []
    missing_fragments = []
    checked_refs = 0

    for elem in root.iter():
        for attr, val in elem.attrib.items():
            if 'views/' in val:
                checked_refs += 1
                parts = val.split('#')
                fpath = urllib.parse.unquote(parts[0])
                if not os.path.exists(fpath):
                    missing_files.append(f'{fpath} (from {val})')
                elif len(parts) > 1 and parts[1]:
                    fname = os.path.basename(fpath)
                    frag = parts[1]
                    m = re.search(r'@viewItems\.(\d+)', frag)
                    if m:
                        idx = int(m.group(1))
                        total = view_items_count.get(fname, 0)
                        if idx >= total:
                            missing_fragments.append(f'{val} (idx={idx} >= total={total} in {fname})')

    print(f'[4] Checked {checked_refs} URI references.')
    print(f'    Missing files: {len(missing_files)}')
    print(f'    Missing/invalid fragments: {len(missing_fragments)}')

    # Check mappings count
    mappings = proj.find('mappingContainer').findall('mappings')
    print(f'[5] Total mappings in LAB.asproj: {len(mappings)}')

    # Check assignments count
    assignments = proj.find('assignmentContainer').findall('assignments')
    print(f'[6] Total assignments in LAB.asproj: {len(assignments)}')

    if not missing_files and not missing_fragments:
        print('[SUCCESS] All validation tests passed with ZERO errors!')
    else:
        print('[FAILURE] Validation failed with errors!')

if __name__ == '__main__':
    validate()
